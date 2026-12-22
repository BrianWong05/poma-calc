/* 黑連（冠軍）＆龍捲雲 — 來源：brybry 遊戲資料表（trainerId 10014900000，2026-12-13 取得，首次推出 2024-05-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10014900000",
    "releaseDate": "2024-05-31",
    "name": "黑連（冠軍）＆龍捲雲",
    "short": "黑連",
    "mon": "龍捲雲",
    "type": "flying",
    "weak": "rock",
    "role": "tech",
    "rarity": 5,
    "category": "master",
    "exRole": "strikeS",
    "tags": [
      "飛行",
      "合眾",
      "冠軍",
      "披風",
      "合眾的冒險"
    ],
    "themeSkills": [
      {"tag": "飛行", "hp": 24, "type": "flying", "atk": 24},
      {"tag": "合眾", "hp": 7, "atk": 4},
      {"tag": "冠軍", "hp": 7, "atk": 4},
      {"tag": "披風", "hp": 8, "atk": 5},
      {"tag": "合眾的冒險", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        100,
        175,
        247,
        533,
        593,
        653,
        833
      ],
      "atk": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        9,
        32,
        53,
        141,
        157,
        173,
        221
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
        11,
        34,
        55,
        143,
        159,
        175,
        223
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
        "id": 846,
        "name": "枯葉風暴",
        "desc": "當天氣為下雨時，攻擊必定會命中。有３０％的機率會降低對手的速度１階段。",
        "group": "move",
        "type": "flying",
        "cat": "spec",
        "power": 179,
        "acc": 80,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "sureHitIf": "rain",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1,
            "chance": 0.3
          }
        ],
        "notes": "「當天氣為下雨時，攻擊必定會命中」以 sureHitIf 表示。"
      },
      {
        "id": 19,
        "name": "飛翔",
        "desc": "變成飛翔狀態。變成飛翔狀態一段時間後，將會解除飛翔狀態並且攻擊對手。在飛翔狀態時，無法做出其他行動。在飛翔狀態時，對手絕大多數的招式不會命中。在飛翔狀態時，若受到拍組招式或拍組極巨化招式攻擊，將會解除飛翔狀態。",
        "group": "move",
        "type": "flying",
        "cat": "phys",
        "power": 169,
        "acc": 95,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "notes": "飛翔是兩段式招式（先變成飛翔狀態，一段時間後才攻擊），照使用者決定（2026-12-20）維持一個動作：當作一次攻擊、不算等待的時間（引擎有等待攻擊的機制，兩段式招式不用）；飛翔狀態中無法行動、對手大多數招式不會命中等也未模擬。"
      },
      {
        "id": 6062,
        "name": "黑風・枯葉風暴",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時攻擊必定會命中。自己的下次物理招式威力增強提高得越多，威力就越大。降低對手的速度２階段。首次使出此招式攻擊成功時，會降低對手的飛行屬性抵抗１階段。",
        "group": "buddy",
        "type": "flying",
        "cat": "spec",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -2
          }
        ],
        "onFirstHit": [
          {
            "op": "rebuff",
            "who": "hitTargets",
            "type": "flying",
            "n": -1
          }
        ],
        "lockedUntilOwnMove": true,
        "powerByBoost": "phys",
        "powerByBoostPer": 0.05,
        "notes": "開放條件「自己使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove 表示；攻擊必定會命中（引擎本來就當作命中）。「自己的下次物理招式威力增強提高得越多，威力就越大」遊戲資料沒有倍率數字，照 PoMaTools 的公式（使用者 2026-12-20 在 PoMaTools 核對；PasioNavi 沒有這招的數字）：下次物理招式威力增強每 1 階威力 +5%，沒有上限（+10 階 ×1.5），看出招當下的階數（枯葉風暴是特殊招式，不會用掉下次物理招式威力增強）。"
      },
      {
        "id": 10149,
        "name": "邁向榮耀的思維",
        "desc": "提高自己的攻擊４階段。讓自己變成下次效果絕佳威力提升狀態。分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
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
            "op": "seNext",
            "who": "self"
          },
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
    "sync": {
      "id": 104200,
      "name": "我願是挑戰者的高牆之枯葉風暴",
      "desc": "當對手的屬性抵抗降低時，威力會提高。",
      "group": "sync",
      "type": "flying",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "targetRebuff"
          },
          "mult": 2,
          "label": "對手屬性抵抗降低"
        }
      ],
      "notes": "「當對手的屬性抵抗降低時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 28012301,
        "name": "合眾的信念",
        "desc": "提高我方全體拍組的特殊招式威力２０％。減輕我方全體拍組受到特殊招式攻擊時的傷害２５％。當我方隊伍中擁有合眾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "合眾",
            "cap": 0.5,
            "cat": "spec"
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 99016801,
        "name": "使季節循環不息的力量",
        "desc": "招式必定會命中。上場時，會提高自己的特攻４階段。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "sureHit": true,
        "alwaysCritScope": "moveAndSync",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 4
              }
            ]
          }
        ],
        "notes": "「除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害」的例外（如對手有防要害的被動）不模擬。"
      },
      {
        "id": 99016901,
        "name": "新手老師的機智",
        "desc": "使出招式攻擊成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。自己的下次物理招式威力增強提高得越多，招式的威力就提高得越多。自己的下次物理招式威力增強提高得越多，拍組招式的威力就提高得越多。",
        "triggers": [
          {
            "on": "afterAttackHit",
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
        "power": [{ "scope": "move", "perBoost": 0.05, "boost": "phys" }, { "scope": "sync", "perBoost": 0.1, "boost": "phys" }],
        "notes": "「自己的下次物理招式威力增強提高得越多，招式（和拍組招式）的威力就提高得越多」遊戲資料表沒有給倍率，照 PoMaTools：下次物理招式威力增強每 1 階，招式威力 +5%、拍組招式威力 +10%，沒有上限（perBoost，加算區）。看這一擊用掉之前的階數。"
      },
      {
        "id": 17070509,
        "name": "拍組招式後賦予物理／特殊增強(２)９",
        "desc": "使出拍組招式後，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterSync",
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
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1001490000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001490001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1001490002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001490003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001490004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001490005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001490006,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001490007,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001490008,
        "x": 1, "y": 2, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001490009,
        "x": 3, "y": 1, "z": -4,
        "name": "特攻下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1001490010,
        "x": 2, "y": 2, "z": -4,
        "name": "枯葉風暴：招式後招式計量槽增加２",
        "energy": 6,
        "orbs": 72,
        "kind": "passive",
        "moveId": 846,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 846,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001490011,
        "x": 1, "y": 3, "z": -4,
        "name": "枯葉風暴：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 846,
        "value": 2
      },
      {
        "cell": 1001490012,
        "x": 3, "y": 2, "z": -5,
        "name": "枯葉風暴：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 846,
        "value": 2
      },
      {
        "cell": 1001490013,
        "x": 2, "y": 3, "z": -5,
        "name": "枯葉風暴：招式後招式計量槽增加４",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 846,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 846,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001490014,
        "x": 1, "y": 4, "z": -5,
        "name": "上場時特攻提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18045102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1001490015,
        "x": 3, "y": 3, "z": -6,
        "name": "枯葉風暴：下降機率提升３",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 846,
        "effect": {
          "statDropChanceMultiplier": 4,
          "notes": "下降機率提升３：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（３階 ×４），這是推測。只提高枯葉風暴本身的追加效果：枯葉風暴的速度−1 30% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1001490016,
        "x": 2, "y": 4, "z": -6,
        "name": "首次上場時計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1001490017,
        "x": -2, "y": 1, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001490018,
        "x": -3, "y": 1, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1001490019,
        "x": -2, "y": 0, "z": 2,
        "name": "飛翔：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 19,
        "value": 3
      },
      {
        "cell": 1001490020,
        "x": -3, "y": 0, "z": 3,
        "name": "飛翔：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 19,
        "value": 3
      },
      {
        "cell": 1001490021,
        "x": -1, "y": -1, "z": 2,
        "name": "飛翔：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 19,
        "value": 3
      },
      {
        "cell": 1001490022,
        "x": -2, "y": -1, "z": 3,
        "name": "飛翔：招式後招式次數回復３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 19,
              "requireHit": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001490023,
        "x": -3, "y": -1, "z": 4,
        "name": "對手失敗時閃避率提升９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1001490024,
        "x": -1, "y": -2, "z": 3,
        "name": "首次上場時賦予物理／特殊增強１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17047301,
          "triggers": [
            {
              "on": "battleStart",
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
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1001490025,
        "x": -2, "y": -2, "z": 4,
        "name": "攻擊時命中率下降４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18049104,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的命中率１階段。"
      },
      {
        "cell": 1001490026,
        "x": 2, "y": -1, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001490027,
        "x": 3, "y": -2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001490028,
        "x": 2, "y": -2, "z": 0,
        "name": "黑風・枯葉風暴：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6062,
        "value": 2
      },
      {
        "cell": 1001490029,
        "x": 1, "y": -2, "z": 1,
        "name": "黑風・枯葉風暴：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6062,
        "value": 2
      },
      {
        "cell": 1001490030,
        "x": 3, "y": -3, "z": 0,
        "name": "黑風・枯葉風暴：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6062,
        "value": 2
      },
      {
        "cell": 1001490031,
        "x": 2, "y": -3, "z": 1,
        "name": "邁向榮耀的思維：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10149,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10149,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10149,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001490032,
        "x": 1, "y": -3, "z": 2,
        "name": "邁向榮耀的思維：招式後挺住９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 10149,
        "effect": null,
        "encoded": false,
        "desc": "招式成功時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1001490033,
        "x": 3, "y": -4, "z": 1,
        "name": "我願是挑戰者的高牆之枯葉風暴：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 104200,
        "value": 25
      },
      {
        "cell": 1001490034,
        "x": 2, "y": -4, "z": 2,
        "name": "邁向榮耀的思維：招式後賦予特殊增強(２)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 10149,
        "effect": {
          "id": 17066409,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10149,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1001490035,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001490036,
        "x": -2, "y": 3, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001490037,
        "x": -1, "y": 3, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001490038,
        "x": -3, "y": 4, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1001490039,
        "x": -2, "y": 4, "z": -2,
        "name": "枯葉風暴：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 846,
        "value": 2
      },
      {
        "cell": 1001490040,
        "x": -3, "y": 5, "z": -2,
        "name": "枯葉風暴：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 846,
        "value": 2
      },
      {
        "cell": 1001490041,
        "x": -1, "y": 4, "z": -3,
        "name": "枯葉風暴：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 846,
        "value": 2
      },
      {
        "cell": 1001490042,
        "x": -2, "y": 5, "z": -3,
        "name": "攻擊時賦予混亂４",
        "energy": 10,
        "orbs": 120,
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
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1001490043,
        "x": -3, "y": 6, "z": -3,
        "name": "我願是挑戰者的高牆之枯葉風暴：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 104200,
        "value": 25
      },
      {
        "cell": 1001490044,
        "x": -1, "y": 5, "z": -4,
        "name": "拍組招式後賦予物理／特殊增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17070909,
          "triggers": [
            {
              "on": "afterSync",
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
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1001490045,
        "x": -2, "y": 6, "z": -4,
        "name": "依對手速度降幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011301,
          "power": [
            {
              "scope": "sync",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "stat": "spe",
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16011301），對手速度 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1001490046,
        "x": 0, "y": 3, "z": -3,
        "name": "我願是挑戰者的高牆之枯葉風暴：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 104200,
        "value": 25
      },
      {
        "cell": 1001490047,
        "x": 0, "y": -3, "z": 3,
        "name": "我願是挑戰者的高牆之枯葉風暴：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 104200,
        "value": 25
      },
      {
        "cell": 1001490048,
        "x": 0, "y": 2, "z": -2,
        "name": "首次上場時賦予物理／特殊增強５",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17047305,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 5
                },
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強５階段。"
      },
      {
        "cell": 1001490049,
        "x": 0, "y": -2, "z": 2,
        "name": "攻擊時＆拍組招式後賦予物理／特殊增強(１)９",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17096209,
          "triggers": [
            {
              "on": "afterAttackHit",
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
              "on": "afterSync",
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
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。使出拍組招式後，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      }
    ],
    "luckyExclusive": [
      {
        "id": 17047301,
        "name": "首次上場時賦予物理／特殊增強１",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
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
        "key": "arcLucky17047301"
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "cond": "crit",
            "scope": "all",
            "value": 0.3
          }
        ],
        "key": "arcLucky13010603"
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "cond": "superEffective",
            "scope": "sync",
            "value": 0.5
          }
        ],
        "key": "arcLucky16010305"
      },
      {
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
        "key": "arcLucky17085605"
      }
    ],
    "notes": [
      "合眾的信念：我方全體拍組的特殊招式威力 +20%，我方每多 1 對合眾標籤拍組 +15%（最多 +50%）；「減輕我方受到特殊招式攻擊時的傷害」不影響輸出，未編碼。",
      "被動「新手老師的機智」的「下次物理招式威力增強越高，招式與拍組招式威力越高」遊戲資料表沒有給倍率數字，照 PoMaTools：每 1 階招式威力 +5%、拍組招式威力 +10%（perBoost，見該被動備註）；黑風・枯葉風暴的威力也照 PoMaTools：每 1 階 +5%（powerByBoostPer，見該招備註）。",
      "石盤「枯葉風暴：下降機率提升３」資料表沒有給倍率，依「等級＋1」約定編成 ×４（枯葉風暴降低速度 30% → 100%），是推測；「招式後挺住９」（挺住狀態）引擎不追蹤，未編碼；石盤保留了未模擬格子的原始說明。",
      "飛翔是兩段式招式，引擎當作一次攻擊；枯葉風暴「下雨時必中」以 sureHitIf 表示。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
