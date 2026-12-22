/* 美極套裝水蓮＆卡璞・蝶蝶 — 來源：brybry 遊戲資料表（trainerId 10160100000，2026-12-14 取得，首次推出 2023-05-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10160100000",
    "releaseDate": "2023-05-14",
    "name": "美極套裝水蓮＆卡璞・蝶蝶",
    "short": "美極套裝水蓮",
    "mon": "卡璞・蝶蝶",
    "type": "psychic",
    "weak": "steel",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "超能力",
      "阿羅拉",
      "給予考驗之人",
      "美極套裝",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "超能力", "type": "psychic", "atk": 30},
      {"tag": "阿羅拉", "atk": 8},
      {"tag": "給予考驗之人", "atk": 8},
      {"tag": "美極套裝", "atk": 9},
      {"tag": "我行我素", "atk": 9}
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
        17,
        54,
        90,
        222,
        250,
        278,
        362
      ],
      "def": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "spa": [
        17,
        54,
        90,
        222,
        250,
        278,
        362
      ],
      "spd": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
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
        "id": 585,
        "name": "月亮之力",
        "desc": "有３０％的機率會降低對手的特攻１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 98,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "target",
            "stat": "spa",
            "n": -1,
            "chance": 0.3
          }
        ],
        "notes": "30% 降低特攻，依「有機率的追加效果」設定（預設當作沒發生）；石盤「月亮之力：下降機率提升２」會提高這個機率（見石盤）。"
      },
      {
        "id": 640,
        "name": "精神場地",
        "desc": "將場地變成精神場地。",
        "group": "move",
        "type": "psychic",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "terrain",
            "type": "psychic",
            "ex": false
          }
        ]
      },
      {
        "id": 6018,
        "name": "新精神利刃",
        "desc": "【開放條件】天氣、場地或領域其中之一生效時【封印條件】天氣、場地和領域全部解除時攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。即使對象為複數，招式的威力也不會降低。當場地為精神場地時，會減少使用２條招式計量槽。",
        "group": "buddy",
        "type": "psychic",
        "cat": "phys",
        "power": 140,
        "acc": 0,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "alwaysCrit": true,
        "requires": "anyField",
        "requiresLabel": "天氣、場地或領域其中之一生效時",
        "gaugeCostDownIf": {
          "cond": {
            "k": "terrain",
            "type": "psychic"
          },
          "n": 2
        },
        "notes": "開放條件「天氣、場地或領域其中之一生效時」、封印條件「天氣、場地和領域全部解除時」以 requires: anyField 表示（場上有任一天氣、場地或領域才能使出）。「除了特定情況之外必定會擊中要害」以 alwaysCrit 表示（特定情況指對手的要害無效效果，引擎沒有）。「當場地為精神場地時，會減少使用２條招式計量槽」以 gaugeCostDownIf（terrain psychic，n 2）表示：精神場地時用 2 條，其他時候 4 條。"
      },
      {
        "id": 11601,
        "name": "拋竿時機！",
        "desc": "提高自己的攻擊和特攻６階段。當場地為精神場地時，會讓自己變成下次效果絕佳威力提升狀態。",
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
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6
          },
          {
            "op": "seNext",
            "who": "self",
            "if": {
              "k": "terrain",
              "type": "psychic"
            }
          }
        ]
      }
    ],
    "sync": {
      "id": 51101,
      "name": "天真無邪地戲弄之至高精神破壞波",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "psychic",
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
        "id": 19024505,
        "name": "首次上場時變成精神場地＆精神場地時間延長５",
        "desc": "首次上場時，會將場地變成精神場地。場地變成精神場地的瞬間在場上時，會延長精神場地的持續時間。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "terrain",
                "type": "psychic",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "terrain",
            "key": "psychic",
            "sec": 50
          }
        ],
        "notes": "精神場地時間延長５：以 50 秒表示（階級 ５ × 10 秒，比照 10002100000）。"
      },
      {
        "id": 13019002,
        "name": "精神場地時威力提升Ｇ２",
        "desc": "當場地為精神場地時，會提高我方全體拍組的招式的威力。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "cond": {
              "k": "terrain",
              "type": "psychic"
            }
          }
        ],
        "notes": "等級 2 → 我方全體拍組的招式 +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字；比照 10017100000 的「…威力提升Ｇ」，作用範圍為寶可夢招式，不含拍組招式）。"
      },
      {
        "id": 17063709,
        "name": "阿卡拉的海風",
        "desc": "當我方使天氣、場地或領域生效時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSetWeather",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 1
              }
            ]
          },
          {
            "on": "teamSetTerrain",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 1
              }
            ]
          },
          {
            "on": "teamSetZone",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「我方使天氣、場地或領域生效時」用 teamSetWeather、teamSetTerrain、teamSetZone 三個觸發表示（比照 10098000002）。"
      }
    ],
    "saPassive": {
      "id": 32017601,
      "name": "洋溢生機的鱗粉",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。當場地為精神場地時，會提高拍組招式的威力。當場地為精神場地時，對手的攻擊不會擊中要害。",
      "power": [
        {
          "scope": "sync",
          "value": 0.5,
          "cond": {
            "k": "terrain",
            "type": "psychic"
          }
        }
      ],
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
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、16018905 精神場地時拍組招式威力↑５（等級 5 → +50%，通用規則：等級 × 10%，遊戲資料沒有倍率數字）、21010601 精神場地時擊中要害無效（只影響我方受到的傷害，未編碼）。"
    },
    "grid": [
      {
        "cell": 1016010000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1016010001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1016010002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1016010003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1016010004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1016010005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1016010006,
        "x": 0, "y": 2, "z": -2,
        "name": "精神場地時威力提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13016101,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "terrain",
                "type": "psychic"
              }
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當場地為精神場地時，會提高招式的威力。"
      },
      {
        "cell": 1016010007,
        "x": 0, "y": 4, "z": -4,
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
        "cell": 1016010008,
        "x": -1, "y": 4, "z": -3,
        "name": "依特攻升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 16014401,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16014401），特攻 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1016010009,
        "x": 0, "y": -2, "z": 2,
        "name": "效果絕佳時威力提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13010401,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1016010010,
        "x": 0, "y": -4, "z": 4,
        "name": "精神場地：招式後場地招式計量槽加速９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 640,
        "effect": {
          "id": 19023709,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 640,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ],
          "notes": "精神場地是寶可夢招式，用 afterMove 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1016010011,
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
          ]
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1016010012,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1016010013,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1016010014,
        "x": 3, "y": 1, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1016010015,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1016010016,
        "x": 2, "y": 2, "z": -4,
        "name": "月亮之力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1016010017,
        "x": 3, "y": 2, "z": -5,
        "name": "月亮之力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1016010018,
        "x": 1, "y": 3, "z": -4,
        "name": "月亮之力：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1016010019,
        "x": 2, "y": 3, "z": -5,
        "name": "月亮之力：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 585,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 585,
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
        "cell": 1016010020,
        "x": 3, "y": 3, "z": -6,
        "name": "電氣場地時威力提升５",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13013705,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ],
          "notes": "電氣場地時才有效（這組自己設定的是精神場地）；等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，會提高招式的威力。"
      },
      {
        "cell": 1016010021,
        "x": 1, "y": 4, "z": -5,
        "name": "拍組招式擊中要害化",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16015101,
          "alwaysCritScope": "sync",
          "notes": "「除了特定情況之外」指對手的要害無效效果，引擎沒有，照一律擊中要害編碼。"
        },
        "encoded": true,
        "desc": "除了特定情況之外，拍組招式必定會擊中要害。"
      },
      {
        "cell": 1016010022,
        "x": 2, "y": 4, "z": -6,
        "name": "月亮之力：下降機率提升２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 585,
        "effect": {
          "id": 22010302,
          "statDropChanceMultiplier": 3,
          "notes": "下降機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３），這是推測。只提高月亮之力本身的追加效果：月亮之力的特攻−1 30% → 90%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1016010023,
        "x": -1, "y": -1, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1016010024,
        "x": -2, "y": -1, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1016010025,
        "x": -3, "y": -1, "z": 4,
        "name": "攻擊下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020101,
          "statImmune": [
            "atk"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1016010026,
        "x": -1, "y": -2, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1016010027,
        "x": -2, "y": -2, "z": 4,
        "name": "新精神利刃：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6018,
        "value": 2
      },
      {
        "cell": 1016010028,
        "x": -3, "y": -2, "z": 5,
        "name": "精神場地：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 640,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 640,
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
        "cell": 1016010029,
        "x": -1, "y": -3, "z": 4,
        "name": "新精神利刃：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6018,
        "value": 2
      },
      {
        "cell": 1016010030,
        "x": -2, "y": -3, "z": 5,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1016010031,
        "x": -3, "y": -3, "z": 6,
        "name": "精神場地：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 640,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 640,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 640,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1016010032,
        "x": -1, "y": -4, "z": 5,
        "name": "精神場地時攻擊時賦予物理增強(１)４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17064404,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "terrain",
                "type": "psychic"
              },
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當場地為精神場地且使出招式攻擊成功時，有５０％的機率會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1016010033,
        "x": -2, "y": -4, "z": 6,
        "name": "精神場地時使出招式時招式計量槽增加９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12022209,
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "if": {
                "k": "terrain",
                "type": "psychic"
              },
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「使出招式時」沒有指名是誰的招式，寶可夢招式、訓練家招式和道具都算（afterMoveOrTrainer）。"
        },
        "encoded": true,
        "desc": "當場地為精神場地且使出招式時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1016010034,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1016010035,
        "x": 3, "y": -2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1016010036,
        "x": 2, "y": -2, "z": 0,
        "name": "新精神利刃：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6018,
        "value": 2
      },
      {
        "cell": 1016010037,
        "x": 1, "y": -2, "z": 1,
        "name": "新精神利刃：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6018,
        "value": 2
      },
      {
        "cell": 1016010038,
        "x": 3, "y": -3, "z": 0,
        "name": "新精神利刃：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6018,
        "value": 2
      },
      {
        "cell": 1016010039,
        "x": 2, "y": -3, "z": 1,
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
        "cell": 1016010040,
        "x": 1, "y": -3, "z": 2,
        "name": "精神場地時招式計量槽加速２",
        "energy": 9,
        "orbs": 108,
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
          ],
          "notes": "精神場地時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25% 的既有算法，不是遊戲資料裡的百分比）。"
        },
        "encoded": true,
        "desc": "當場地為精神場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1016010041,
        "x": 3, "y": -4, "z": 1,
        "name": "依攻擊升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010601,
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010601），攻擊 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1016010042,
        "x": 2, "y": -4, "z": 2,
        "name": "拍組招式後變成精神場地",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19024901,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "terrain",
                  "type": "psychic",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會將場地變成精神場地。"
      },
      {
        "cell": 1016010043,
        "x": -2, "y": 1, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1016010044,
        "x": -3, "y": 2, "z": 1,
        "name": "特攻下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1016010045,
        "x": -2, "y": 2, "z": 0,
        "name": "月亮之力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1016010046,
        "x": -1, "y": 2, "z": -1,
        "name": "月亮之力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1016010047,
        "x": -3, "y": 3, "z": 0,
        "name": "拋竿時機！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11601,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11601,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11601,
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
        "cell": 1016010048,
        "x": -2, "y": 3, "z": -1,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1016010049,
        "x": -1, "y": 3, "z": -2,
        "name": "精神場地時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17042901,
          "notes": "精神場地時每次行動後回復自己的 HP：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當場地為精神場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1016010050,
        "x": -3, "y": 4, "z": -1,
        "name": "拋竿時機！：招式後計數加速９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11601,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11601,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1016010051,
        "x": -2, "y": 4, "z": -2,
        "name": "依特攻升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13014901,
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13014901）：自己的特攻每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1016010052,
        "x": 0, "y": 3, "z": -3,
        "name": "天真無邪地戲弄之至高精神破壞波：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 51101,
        "value": 25
      },
      {
        "cell": 1016010053,
        "x": 0, "y": -3, "z": 3,
        "name": "天真無邪地戲弄之至高精神破壞波：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 51101,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "ex13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000418，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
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
        "notes": "塔專用潛能餅乾（itemId 540000000418，PotentialLot 707004 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "ex17047302",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000418，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-05-14 核對 PoMaTools 的 _startDate（2023-05-14T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 strikeP、EX 體系 sprint（2024-06-07 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。沒有極巨化、超級進化或太晶化資料（PoMaTools features 的 dynamax、megaEvolution、tera 都是 false），max 為 null。",
      "新精神利刃：開放條件「天氣、場地或領域其中之一生效時」以 requires: anyField 表示；「除了特定情況之外必定會擊中要害」以 alwaysCrit 表示；「當場地為精神場地時，會減少使用２條招式計量槽」以 gaugeCostDownIf 表示（精神場地時 2 條，其他時候 4 條）。",
      "拋竿時機！：攻擊和特攻各 +6 階，「當場地為精神場地時變成下次效果絕佳威力提升狀態」編成 if: 精神場地的 seNext。",
      "被動「首次上場時變成精神場地＆精神場地時間延長５」編成 battleStart 的精神場地與 50 秒的延長（階級 ５ × 10 秒）；「精神場地時威力提升Ｇ２」依通用規則（等級 × 10%）編成我方全體拍組的寶可夢招式 +20%（作用範圍為招式，不含拍組招式，是推測）；「阿卡拉的海風」用 teamSetWeather、teamSetTerrain、teamSetZone 三個觸發表示「我方使天氣、場地或領域生效時」。",
      "超覺醒被動「洋溢生機的鱗粉」（TrainerSpecialAwaking 32017601，超覺醒 5 解鎖）：首次上場時計數加速１、精神場地時拍組招式威力 +50%（估算，等級 5 × 10%）；「精神場地時擊中要害無效」只影響我方受傷，未編碼。",
      "石盤「依攻擊升幅拍組招式↑」「依特攻升幅拍組招式↑」依官方效果資料 16010601、16014401 逐階計算；「依特攻升幅威力提升」依官方效果資料 13014901，招式每階 +5%、最多 +30%；「精神場地時威力提升１」「效果絕佳時威力提升１」「電氣場地時威力提升５」依通用規則等級 × 10%（電氣場地要場上真的是電氣場地才生效）；「拍組招式擊中要害化」用 alwaysCritScope: sync。",
      "石盤有機率的效果（月亮之力降低特攻 30%、招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%、精神場地時攻擊時賦予物理增強 50%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式的石盤依規則用 afterTrainer 加 moveId；「招式後場地招式計量槽加速９」用 gaugeAccelField；「月亮之力：下降機率提升２」依「等級＋1」約定編成 ×３（30% → 90%），是推測。",
      "未編碼：「精神場地時ＨＰ回復１」回復 HP 不影響輸出。「全種類下降無效」「攻擊下降無效」「特攻下降無效」用 statImmune，「解除妨害狀態」用 cureFirst: interference 表示。",
      "專屬幸運技能（塔專用潛能餅乾，itemId 540000000418，PotentialLot 707004）三選一：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２，數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
