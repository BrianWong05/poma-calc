/* 剛石＆葉伊布 — 來源：brybry 遊戲資料表（trainerId 10284000000，2026-12-13 取得，首次推出 2023-05-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10284000000",
    "releaseDate": "2023-05-31",
    "name": "剛石＆葉伊布",
    "short": "剛石",
    "mon": "葉伊布",
    "type": "grass",
    "weak": "flying",
    "role": "tech",
    "rarity": 5,
    "category": "master",
    "exRole": "sprint",
    "tags": [
      "草",
      "神奧",
      "愛好自然之人",
      "知識豐富",
      "洗翠的冒險"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "type": "grass",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "神奧",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "愛好自然之人",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "知識豐富",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "洗翠的冒險",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        96,
        162,
        225,
        478,
        530,
        582,
        738
      ],
      "atk": [
        16,
        75,
        132,
        352,
        400,
        448,
        592
      ],
      "def": [
        19,
        46,
        70,
        169,
        189,
        209,
        269
      ],
      "spa": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        17,
        41,
        62,
        150,
        170,
        190,
        250
      ],
      "spe": [
        15,
        57,
        96,
        250,
        282,
        314,
        410
      ]
    },
    "moves": [
      {
        "id": 348,
        "name": "葉刃",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 80,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "critStage": 1
      },
      {
        "id": 235,
        "name": "光合作用",
        "desc": "回復自己的ＨＰ，約為自己最大ＨＰ的５０％。當天氣為日照強烈時，回復約６０％。當天氣為下雨、冰雹或沙暴時，回復約４０％。",
        "group": "move",
        "type": "grass",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "healMaxHp",
            "percent": 50,
            "if": "noWeather"
          },
          {
            "op": "healMaxHp",
            "percent": 60,
            "if": {
              "k": "sunny"
            }
          },
          {
            "op": "healMaxHp",
            "percent": 40,
            "if": {
              "k": "weather",
              "key": "rain"
            }
          },
          {
            "op": "healMaxHp",
            "percent": 40,
            "if": {
              "k": "weather",
              "key": "hail"
            }
          },
          {
            "op": "healMaxHp",
            "percent": 40,
            "if": {
              "k": "weather",
              "key": "sandstorm"
            }
          }
        ],
        "notes": "回復約 50％（日照強烈 60％、下雨／冰雹／沙暴 40％）的 HP，用 healMaxHp 加天氣條件表示。"
      },
      {
        "id": 6019,
        "name": "飛葉快刀・銳刃",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時容易擊中要害。降低對手的防禦１階段。降低對手的草屬性抵抗１階段。當天氣為日照強烈時，還會再降低對手的防禦１階段。",
        "group": "buddy",
        "type": "grass",
        "cat": "phys",
        "power": 150,
        "acc": 100,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "critStage": 1,
        "lockedUntilOwnMove": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1
          },
          {
            "op": "rebuff",
            "who": "opps",
            "type": "grass",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "if": "sunny"
          }
        ],
        "notes": "開放條件「自己使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove 表示。"
      },
      {
        "id": 12840,
        "name": "刻不容緩！",
        "desc": "提高自己的攻擊６階段。提高自己的防禦４階段。當天氣為日照強烈時，會讓自己發動拍組招式所需的行動數減少１次。",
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
            "stat": "def",
            "n": 4
          },
          {
            "op": "syncCd",
            "n": -1,
            "if": "sunny"
          }
        ]
      }
    ],
    "sync": {
      "id": 96400,
      "name": "加速的時間之飛葉快刀",
      "desc": "自己的攻擊提高得越多，威力就越大。",
      "group": "sync",
      "type": "grass",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "atk",
      "notes": "「自己的攻擊提高得越多，威力就越大」遊戲資料沒有倍率數字，依引擎既有的估算（每階 +16.7%，上限 ×2）。"
    },
    "max": null,
    "passives": [
      {
        "id": 28011801,
        "name": "神奧的鬥志",
        "desc": "提高我方全體拍組的物理招式威力２０％。減輕我方全體拍組受到物理招式攻擊時的傷害２５％。當我方隊伍中擁有神奧標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "神奧",
            "cat": "phys",
            "cap": 0.5
          }
        ],
        "notes": "我方受物理招式攻擊時的減傷尚未模擬。"
      },
      {
        "id": 13019205,
        "name": "洗翠流動的時間",
        "desc": "首次上場時，會將天氣變成日照強烈的狀態。使出拍組招式後，會將天氣變成日照強烈的狀態。當天氣為日照強烈時，會提高招式的威力。",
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
          },
          {
            "on": "afterSync",
            "do": [
              {
                "op": "weather",
                "key": "sunny",
                "ex": false
              }
            ]
          }
        ],
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "sunny"
          }
        ],
        "notes": "「日照強烈時招式威力提升」依通用規則階級 × 10%（id 末碼 5 → +50%），遊戲資料沒有直接給百分比；天氣持續時間依引擎設定。"
      },
      {
        "id": 18051401,
        "name": "寶可夢／拍組／拍組極巨化招式擊中要害化",
        "desc": "除了特定情況之外，只要寶可夢招式、拍組招式或拍組極巨化招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "all"
      },
      {
        "id": 17043909,
        "name": "擊中要害時下次不消耗計量槽９",
        "desc": "擊中對手要害時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "crit",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          },
          {
            "on": "afterSync",
            "if": "crit",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1028400000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028400001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028400002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028400003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028400004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028400005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028400006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028400007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028400008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028400009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028400010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "葉刃：威力+3",
        "kind": "power",
        "moveId": 348,
        "value": 3
      },
      {
        "cell": 1028400011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "葉刃：威力+3",
        "kind": "power",
        "moveId": 348,
        "value": 3
      },
      {
        "cell": 1028400012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "葉刃：威力+3",
        "kind": "power",
        "moveId": 348,
        "value": 3
      },
      {
        "cell": 1028400013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "葉刃：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 348,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 348,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1028400014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時防禦下降Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 18051102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "def",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的防禦２階段。"
      },
      {
        "cell": 1028400015,
        "x": 3, "y": 3, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "依對手防禦降幅威力↑",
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
        "cell": 1028400016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "擊中要害時威力提升２",
        "kind": "passive",
        "effect": {
          "id": 13010602,
          "power": [
            {
              "scope": "all",
              "value": 0.2,
              "cond": "crit"
            }
          ]
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1028400017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028400018,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028400019,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028400020,
        "x": -3, "y": 0, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時攻擊招式威力↓２",
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當天氣為日照強烈時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1028400021,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028400022,
        "x": -2, "y": -1, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "招式擊中要害時賦予混亂９",
        "kind": "passive",
        "effect": {
          "id": 17042409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "crit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion"
                }
              ]
            }
          ],
          "notes": "說明寫「招式」，依名稱只算寶可夢招式和同步招式；拍組招式有另外的同類被動，不在此編碼。"
        },
        "encoded": true,
        "desc": "招式擊中對手要害時，會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1028400023,
        "x": -3, "y": -1, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "光合作用：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 235,
        "effect": null,
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1028400024,
        "x": -1, "y": -2, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "光合作用：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 235,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 235,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 235,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028400025,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "光合作用：招式後賦予物理增強(２)９",
        "kind": "passive",
        "moveId": 235,
        "effect": {
          "id": 17060309,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 235,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1028400026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028400027,
        "x": 3, "y": -2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "飛葉快刀・銳刃：威力+2",
        "kind": "power",
        "moveId": 6019,
        "value": 2
      },
      {
        "cell": 1028400028,
        "x": 2, "y": -2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "飛葉快刀・銳刃：威力+2",
        "kind": "power",
        "moveId": 6019,
        "value": 2
      },
      {
        "cell": 1028400029,
        "x": 1, "y": -2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "飛葉快刀・銳刃：威力+2",
        "kind": "power",
        "moveId": 6019,
        "value": 2
      },
      {
        "cell": 1028400030,
        "x": 3, "y": -3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "晴天時異常無效",
        "kind": "passive",
        "effect": {
          "id": 17011001,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": "sunny"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，不會陷入異常狀態。"
      },
      {
        "cell": 1028400031,
        "x": 2, "y": -3, "z": 1,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "晴天時招式計量槽加速２",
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
        "cell": 1028400032,
        "x": 1, "y": -3, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "晴天時拍組招式威力提升５",
        "kind": "passive",
        "effect": {
          "id": 16010405,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "sunny"
            }
          ],
          "notes": "晴天時拍組招式威力 +50%（階級 ５ × 10%，通用規則，遊戲資料沒有直接給百分比）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高拍組招式的威力。"
      },
      {
        "cell": 1028400033,
        "x": 3, "y": -4, "z": 1,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "HP+30",
        "kind": "stat",
        "stat": "hp",
        "value": 30
      },
      {
        "cell": 1028400034,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "晴天時間延長５",
        "kind": "passive",
        "effect": {
          "id": 19020805,
          "extends": [
            {
              "field": "weather",
              "key": "sunny",
              "sec": 50
            }
          ],
          "notes": "晴天時間延長５以 50 秒表示（階級 ５ × 10 秒）。"
        },
        "encoded": true,
        "desc": "天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。"
      },
      {
        "cell": 1028400035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028400036,
        "x": -2, "y": 3, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "攻擊下降無效",
        "kind": "passive",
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
        "cell": 1028400037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028400038,
        "x": -3, "y": 4, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028400039,
        "x": -2, "y": 4, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "葉刃：威力+3",
        "kind": "power",
        "moveId": 348,
        "value": 3
      },
      {
        "cell": 1028400040,
        "x": -3, "y": 5, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "葉刃：威力+3",
        "kind": "power",
        "moveId": 348,
        "value": 3
      },
      {
        "cell": 1028400041,
        "x": -1, "y": 4, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "葉刃：招式後賦予物理增強(１)２",
        "kind": "passive",
        "moveId": 348,
        "effect": {
          "id": 17064702,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 348,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1028400042,
        "x": -2, "y": 5, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "刻不容緩！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12840,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12840,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12840,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028400043,
        "x": -3, "y": 6, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "刻不容緩！：招式後防禦提升２",
        "kind": "passive",
        "moveId": 12840,
        "effect": {
          "id": 18046502,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12840,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的防禦２階段。"
      },
      {
        "cell": 1028400044,
        "x": -1, "y": 5, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後下次傷害防禦",
        "kind": "passive",
        "effect": {
          "id": 17046901,
          "notes": "「首次使出拍組招式時，讓自己變成下次傷害防禦狀態」只影響受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1028400045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依攻擊升幅拍組招式↑",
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
        "cell": 1028400046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "加速的時間之飛葉快刀：威力+25",
        "kind": "power",
        "moveId": 96400,
        "value": 25
      },
      {
        "cell": 1028400047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "加速的時間之飛葉快刀：威力+25",
        "kind": "power",
        "moveId": 96400,
        "value": 25
      },
      {
        "cell": 1028400048,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "使用同步招式攻擊時變成青草場地＆青草場地時間延長３",
        "kind": "passive",
        "effect": {
          "id": 19062103,
          "triggers": [
            {
              "on": "afterAttackHit",
              "group": "buddy",
              "do": [
                {
                  "op": "terrain",
                  "type": "grass",
                  "ex": false
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "terrain",
              "key": "grass",
              "sec": 30
            }
          ],
          "notes": "「同步招式」依 FORMAT.md 對應同步招式（group: buddy，飛葉快刀・銳刃）；青草場地時間延長３以 30 秒表示（階級 ３ × 10 秒）。"
        },
        "encoded": true,
        "desc": "使出同步招式攻擊成功時，會將場地變成青草場地。場地變成青草場地的瞬間在場上時，會延長青草場地的持續時間。"
      },
      {
        "cell": 1028400049,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "晴天時寶可夢招式及拍組招式↑Ｇ３",
        "kind": "passive",
        "effect": {
          "id": 13082803,
          "power": [
            {
              "scope": "moveAndSync",
              "who": "allies",
              "value": 0.3,
              "cond": "sunny"
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高我方全體拍組的招式和拍組招式的威力。"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex16010404",
        "id": 16010404,
        "name": "晴天時拍組招式威力提升４",
        "desc": "當天氣為日照強烈時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": "sunny"
          }
        ],
        "notes": "晴天時拍組招式威力 +40%（階級 ４ × 10%，通用規則，遊戲資料沒有直接給百分比）。"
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
        ]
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
        ]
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
                "n": 5,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ]
      }
    ],
    "notes": [
      "Trainer 表 role 3、PoMaTools exRole 4：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role tech、exRole sprint。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，這組拍組在 ScoutPickup 裡只出現在 includePairTypes 只有 MasterFair 的搜尋（event_5050_1W_FesPickup_01、event_6100_4W_MasterFes_09／010 等），所以歸類為大師；首次推出日期 2023-05-31 取自 PoMaTools 的 _startDate（UTC）。",
      "Trainer 表沒有超覺醒，沒有 EX 體系欄位；Trainer 表沒有 verbose 名稱，名稱取 trainer_name。",
      "「神奧的鬥志」減輕我方全體受到物理招式攻擊時的傷害（含神奧標籤加成）只影響我方受傷，未模擬。",
      "「洗翠流動的時間」：首次上場和使出拍組招式後把天氣變成日照強烈（weather sunny）；日照強烈時招式威力提升 +50% 依通用規則階級 × 10%。光合作用的回復量依天氣不同，用 healMaxHp 加天氣條件表示。",
      "飛葉快刀・銳刃是對手全體的攻擊：降低防禦和草屬性抵抗套用在全體對手；日照強烈時再降低防禦 1 階段以 if: sunny 表示。",
      "石盤「晴天時攻擊招式威力↓２」「首次拍組招式後下次傷害防禦」只影響受到的傷害，「ＨＰ回復招式回復量增加１」只影響 HP，皆未編碼。",
      "石盤「依對手防禦降幅威力↑」依官方效果資料 13013801，招式每階 +5%、最多 +30%。「依攻擊升幅拍組招式↑」依官方效果資料 16010601 逐階計算。",
      "石盤「晴天時拍組招式威力提升５」+50%、「擊中要害時威力提升２」+20%、「晴天時寶可夢招式及拍組招式↑Ｇ３」+30%，以及專屬幸運技能「晴天時拍組招式威力提升４」+40%，都依通用規則階級 × 10%。",
      "石盤「招式後招式計量槽增加３」40％、「招式後招式次數回復２」30％、「招式後賦予物理增強(１)２」30％ 都依「有機率的追加效果」設定。",
      "石盤「使用同步招式攻擊時變成青草場地＆青草場地時間延長３」：同步招式是飛葉快刀・銳刃（group: buddy），時間延長以 30 秒表示。",
      "專屬幸運技能：「晴天時拍組招式威力提升４」為剛石專用潛能餅乾１（itemId 540000000095）；「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」為塔專用的潛能餅乾１（itemId 540000000421，三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
