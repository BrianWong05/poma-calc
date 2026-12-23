/* 阿渡（2021新春）＆暴鯉龍 — 來源：brybry 遊戲資料表（trainerId 10111400000，2026-12-14 取得，首次推出 2021-01-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10111400000",
    "releaseDate": "2021-01-01",
    "name": "阿渡（2021新春）＆暴鯉龍",
    "short": "阿渡（2021新春）",
    "mon": "暴鯉龍",
    "type": "flying",
    "weak": "electric",
    "role": "strikeP",
    "rarity": 5,
    "category": "seasonal",
    "exRole": "tech",
    "tags": [
      "飛行",
      "關都",
      "季節服裝",
      "組隊對戰"
    ],
    "themeSkills": [
      {
        "tag": "飛行",
        "type": "flying",
        "atk": 30
      },
      {
        "tag": "關都",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "組隊對戰",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        98,
        171,
        240,
        515,
        575,
        635,
        815
      ],
      "atk": [
        25,
        72,
        117,
        293,
        329,
        365,
        473
      ],
      "def": [
        10,
        28,
        46,
        112,
        124,
        136,
        172
      ],
      "spa": [
        25,
        75,
        123,
        310,
        350,
        390,
        510
      ],
      "spd": [
        11,
        32,
        50,
        127,
        143,
        159,
        207
      ],
      "spe": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ]
    },
    "moves": [
      {
        "id": 340,
        "name": "彈跳",
        "desc": "變成彈跳狀態。變成彈跳狀態一段時間後，將會解除彈跳狀態並且攻擊對手。有３０％的機率會讓對手陷入麻痺狀態。在彈跳狀態時，無法做出其他行動。在彈跳狀態時，對手絕大多數的招式不會命中。在彈跳狀態時，若受到拍組招式或拍組極巨化招式攻擊，將會解除彈跳狀態。",
        "group": "move",
        "type": "flying",
        "cat": "phys",
        "power": 182,
        "acc": 85,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.3
          }
        ],
        "notes": "彈跳是兩段式招式（先變成彈跳狀態，一段時間後才攻擊），照使用者決定（2026-12-20）維持一個動作：當作一次攻擊、不算等待的時間（引擎有等待攻擊的機制，兩段式招式不用）；彈跳狀態中無法行動、對手招式大多不會命中、被拍組招式攻擊會解除也未模擬。只計算攻擊的傷害與麻痺。"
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
        "id": 63,
        "name": "破壞光線",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "flying",
        "cat": "spec",
        "power": 223,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "資料表的招式屬性是一般；被動「飛行屬性替換」會把一般屬性的招式變成飛行屬性，引擎沒有屬性替換機制，所以直接以飛行屬性編碼。"
      },
      {
        "id": 11114,
        "name": "冠絕天下！",
        "desc": "幫自己增加３條招式計量槽。提高自己的攻擊、特攻和命中率１階段。受到自己所剩ＨＰ的３３％的傷害。",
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
            "op": "gauge",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1
          },
          {
            "op": "loseCurrentHp",
            "percent": 33
          }
        ],
        "notes": "「受到自己所剩ＨＰ的３３％的傷害」用 loseCurrentHp 表示：HP 降到危機以下時會發動石盤「危機時計數加速至多一次９」。"
      }
    ],
    "sync": {
      "id": 82700,
      "name": "盛裝王者之飛行衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "flying",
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
        "id": 13050201,
        "name": "飛行屬性替換",
        "desc": "一般屬性的招式會變成飛行屬性。",
        "notes": "「一般屬性的招式會變成飛行屬性」：引擎沒有屬性替換機制，已直接把唯一的一般屬性招式破壞光線（資料表屬性一般）編為飛行屬性。"
      },
      {
        "id": 13010505,
        "name": "威力隨招式計量槽提升５",
        "desc": "選擇招式時，招式計量槽的剩餘量越多，招式的威力就提高得越多。",
        "power": [
          {
            "scope": "move",
            "perGauge": 0.05
          }
        ],
        "notes": "「選擇招式時，招式計量槽的剩餘量越多，招式的威力就提高得越多」：選擇招式時每有 1 格計量槽 +5%（等級 ５），6 格 +30%；只算整格，看付出招式消耗前的格數。依據：Bulbapedia（Power Flux：格數 × 等級 ÷ 100）和 brybry-pokemas-enhancer（每級最多 +6%）一致，官方效果資料 13010505 也是每格 +5%。只加寶可夢招式（含同步招式）。"
      },
      {
        "id": 15010301,
        "name": "首次拍組招式後計數加速１",
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
        ],
        "notes": "首次使出拍組招式時倒數 −1（＝第二次拍組招式少 1 次行動）。引擎在拍組招式後先把倒數重設成起始值，再觸發 afterSync，所以這個 −1 會保留。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011140000,
        "x": 1,
        "y": 0,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011140001,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011140002,
        "x": 0,
        "y": -1,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011140003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011140004,
        "x": -1,
        "y": 1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011140005,
        "x": 0,
        "y": 1,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011140006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011140007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011140008,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "破壞光線：命中率+5",
        "kind": "accuracy",
        "moveId": 63,
        "value": 5
      },
      {
        "cell": 1011140009,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011140010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011140011,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "破壞光線：威力+3",
        "kind": "power",
        "moveId": 63,
        "value": 3
      },
      {
        "cell": 1011140012,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "破壞光線：命中率+5",
        "kind": "accuracy",
        "moveId": 63,
        "value": 5
      },
      {
        "cell": 1011140013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "破壞光線：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 63,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ],
              "moveId": 63
            }
          ],
          "notes": "等級 2 → 30％機率（資料表 MoveAndPassiveSkillDigit）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011140014,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "下雨時拍組招式提升５",
        "kind": "passive",
        "effect": {
          "id": 16011205,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "rain"
            }
          ],
          "notes": "等級 5 → 下雨時拍組招式威力 +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高拍組招式的威力。"
      },
      {
        "cell": 1011140015,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 3,
        "name": "破壞光線：威力+3",
        "kind": "power",
        "moveId": 63,
        "value": 3
      },
      {
        "cell": 1011140016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "破壞光線：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 63,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ],
              "moveId": 63
            }
          ],
          "notes": "等級 3 → 40％機率（資料表 MoveAndPassiveSkillDigit）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011140017,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011140018,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011140019,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 4,
        "orbs": 48,
        "name": "彈跳：威力+3",
        "kind": "power",
        "moveId": 340,
        "value": 3
      },
      {
        "cell": 1011140020,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011140021,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "name": "彈跳：招式後招式次數回復１",
        "kind": "passive",
        "moveId": 340,
        "effect": {
          "id": 13060201,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 340,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 340,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011140022,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 4,
        "orbs": 48,
        "name": "彈跳：命中率+5",
        "kind": "accuracy",
        "moveId": 340,
        "value": 5
      },
      {
        "cell": 1011140023,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "彈跳：命中率+5",
        "kind": "accuracy",
        "moveId": 340,
        "value": 5
      },
      {
        "cell": 1011140024,
        "x": -2,
        "y": -3,
        "z": 5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "彈跳：威力+3",
        "kind": "power",
        "moveId": 340,
        "value": 3
      },
      {
        "cell": 1011140025,
        "x": -3,
        "y": -3,
        "z": 6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1011140026,
        "x": -1,
        "y": -4,
        "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "彈跳：下雨時招式瞄準要害２",
        "kind": "passive",
        "moveId": 340,
        "effect": {
          "id": 18050502,
          "critStage": [
            {
              "scope": "move",
              "n": 2,
              "moveId": 340,
              "cond": "rain"
            }
          ],
          "notes": "「容易擊中要害」依官方效果資料 18050502 編成 +2 階（說明文字沒有寫階數；同系列等級 1、2、3 的數值依序是 1、2、3，等級 1 是 +1 階）。沒有在遊戲裡實測。"
        },
        "encoded": true,
        "desc": "當天氣為下雨且使出招式攻擊時，容易擊中要害。"
      },
      {
        "cell": 1011140027,
        "x": -2,
        "y": -4,
        "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後快攻次數回復１",
        "kind": "passive",
        "effect": {
          "id": 16020201,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 340,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「有快攻效果的招式」只有彈跳（340，Move 表 tags 含快攻 bit 4），回復 1 次。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己有快攻效果的招式的使用次數回復１次。"
      },
      {
        "cell": 1011140028,
        "x": 2,
        "y": -1,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011140029,
        "x": 3,
        "y": -2,
        "z": -1,
        "energy": 4,
        "orbs": 48,
        "name": "彈跳：威力+3",
        "kind": "power",
        "moveId": 340,
        "value": 3
      },
      {
        "cell": 1011140030,
        "x": 2,
        "y": -2,
        "z": 0,
        "energy": 8,
        "orbs": 96,
        "name": "下雨時妨害狀態無效",
        "kind": "passive",
        "effect": {
          "id": 17011301,
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": "rain"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1011140031,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011140032,
        "x": 3,
        "y": -3,
        "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "下雨時招式計量槽加速３",
        "kind": "passive",
        "effect": {
          "id": 12010103,
          "gaugeAccel": [
            {
              "n": 3,
              "cond": "rain"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1011140033,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "彈跳：招式後招式次數回復１",
        "kind": "passive",
        "moveId": 340,
        "effect": {
          "id": 13060201,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 340,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 340,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011140034,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "彈跳：威力+3",
        "kind": "power",
        "moveId": 340,
        "value": 3
      },
      {
        "cell": 1011140035,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "危機時計數加速至多一次９",
        "kind": "passive",
        "effect": {
          "id": 15010809,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「陷入危機時（對戰中僅限１次）」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
        },
        "encoded": true,
        "desc": "對戰中僅限１次，在陷入危機時會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1011140036,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "下雨時威力提升２",
        "kind": "passive",
        "effect": {
          "id": 13011602,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "rain"
            }
          ],
          "notes": "等級 2 → 下雨時招式威力 +20%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高招式的威力。"
      },
      {
        "cell": 1011140037,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011140038,
        "x": -3,
        "y": 2,
        "z": 1,
        "energy": 7,
        "orbs": 84,
        "name": "冠絕天下！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11114,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11114,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11114,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011140039,
        "x": -2,
        "y": 2,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011140040,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 4,
        "orbs": 48,
        "name": "破壞光線：威力+3",
        "kind": "power",
        "moveId": 63,
        "value": 3
      },
      {
        "cell": 1011140041,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "破壞光線：對手麻痺時威力提升１",
        "kind": "passive",
        "moveId": 63,
        "effect": {
          "id": 13011201,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "moveId": 63
            }
          ],
          "notes": "等級 1 → 招式威力 +10%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1011140042,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "上場時攻擊下降Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 18040101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的攻擊１階段。"
      },
      {
        "cell": 1011140043,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "彈跳：異常機率提升１",
        "kind": "passive",
        "moveId": 340,
        "effect": {
          "id": 22010101,
          "moveId": 340,
          "statusChanceMultiplier": 2,
          "statusFamily": "abnormal",
          "notes": "異常機率提升１：依官方效果資料 22010101，成功率變成 2 倍（彈跳的麻痺 30% 變 60%）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1011140044,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "下雨時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17041501,
          "notes": "下雨時每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1011140045,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "其他拍組瀕死時攻擊↑１",
        "kind": "passive",
        "effect": {
          "id": 18042101,
          "triggers": [
            {
              "on": "otherFainted",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當自己以外的拍組陷入瀕死狀態時，會提高自己的攻擊１階段。"
      },
      {
        "cell": 1011140046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "盛裝王者之飛行衝擊：威力+25",
        "kind": "power",
        "moveId": 82700,
        "value": 25
      },
      {
        "cell": 1011140047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "盛裝王者之飛行衝擊：威力+25",
        "kind": "power",
        "moveId": 82700,
        "value": 25
      },
      {
        "cell": 1011140048,
        "x": 0,
        "y": 2,
        "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1011140049,
        "x": 0,
        "y": 4,
        "z": -4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 4,
        "name": "冠絕天下！：招式後攻擊特攻提升２階段９",
        "kind": "passive",
        "moveId": 11114,
        "effect": {
          "id": 18113009,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11114,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊和特攻２階段。"
      },
      {
        "cell": 1011140050,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "上場時擊中要害率提升３",
        "kind": "passive",
        "effect": {
          "id": 18041903,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的擊中要害率３階段。"
      },
      {
        "cell": 1011140051,
        "x": 0,
        "y": -2,
        "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1011140052,
        "x": 0,
        "y": -4,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "冠絕天下！：招式後賦予特殊增強(５)９",
        "kind": "passive",
        "moveId": 11114,
        "effect": {
          "id": 17101309,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11114,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 5
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強５階段。"
      },
      {
        "cell": 1011140053,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "拍組招式威力隨招式計量槽提升",
        "kind": "passive",
        "effect": {
          "id": 16013701,
          "power": [
            {
              "scope": "sync",
              "syncPowerFlux": true
            }
          ],
          "notes": "「選擇拍組招式時，招式計量槽的剩餘量越多，拍組招式的威力就提高得越多」：官方效果資料 16013701 是選招時 1～6 格 +17%／+33%／+50%／+67%／+84%／+100%；引擎照 Pasionavi 以完整格數 ÷ 6 計算，和官方差不到 1 個百分點。"
        },
        "encoded": true,
        "desc": "選擇拍組招式時，招式計量槽的剩餘量越多，拍組招式的威力就提高得越多。"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex13010405",
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000285，PotentialLot 707004，三選一之一）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000285，PotentialLot 707004，三選一之一）。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000285，PotentialLot 707004，三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 0、PoMaTools exRole 3（Trainer 表沒有 exRole 欄位）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeP、exRole tech。",
      "分類 seasonal（Trainer 表 exclusivity 3，PoMaTools exclusivity 3）；首次推出日期 2021-01-01 取自 PoMaTools 的 _startDate（1609480800000，UTC）。",
      "這組是較早期的拍組：Trainer 表沒有超覺醒（TrainerSpecialAwaking 沒有資料），也沒有超級進化、極巨化或其他型態（MonsterVariation 沒有資料），所以 saPassive、max 都是 null。",
      "被動「飛行屬性替換」與破壞光線：Move 表的屬性是一般（type 1），被動把一般屬性的招式變成飛行屬性；引擎沒有屬性替換，已直接把破壞光線編為飛行屬性。",
      "「彈跳」的彈跳狀態（蓄力、期間無法行動、迴避大多數招式）未模擬；異常機率提升１的倍率（×２）依官方效果資料。",
      "「冠絕天下！」自己受到所剩ＨＰ的３３％的傷害（loseCurrentHp）；說明裡的數字（計量槽３條、階段１、傷害３３％）取自 MoveAndPassiveSkillDigit。",
      "「下雨時ＨＰ回復１」只影響我方 HP，未模擬；「危機時計數加速至多一次９」用 firstPinch 觸發；「拍組招式後快攻次數回復１」回復彈跳（Move 表 tags 含快攻）1 次。",
      "「招式後招式計量槽增加２／３」「招式後招式次數回復１／２」分別是 30％／40％／20％／30％ 機率，依「有機率的追加效果」設定（預設當作沒發生）；「冠絕天下！」為訓練家招式，其「招式後招式次數回復２」用 afterTrainer。",
      "「下雨時拍組招式提升５」「下雨時威力提升２」「對手麻痺時威力提升１」的百分比依官方效果資料；「彈跳：下雨時招式瞄準要害２」依官方效果資料 18050502 以 +2 階要害編碼。",
      "「其他拍組瀕死時攻擊↑１」以 otherFainted 編碼：我方和對手都算，倒下一隻自己攻擊 +1（官方日文是「自分以外が」、英文是「another Pokémon on the field of play」，遊戲資料的條件值 u4=25 u5=4 也和「我方」的 u5=2 不同）；「上場時攻擊下降Ｇ１」以 battleStart 對對手全體攻擊 −1 編碼。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用潛能餅乾１（itemId 540000000285，PotentialLot 707004，三選一）。",
      "石盤 cellId 1011140048–1011140053 這 6 格取自遊戲 2.76（AbilityPanel 的時程 chara_8120_0108_FOREVER，2027-01-08 06:00 UTC 開放）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
