/* 美極套裝妮莫＆吼叫尾 — 來源：brybry 遊戲資料表（trainerId 10289100000，2026-12-13 取得，首次推出 2024-08-18）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10289100000",
    "releaseDate": "2024-08-18",
    "name": "美極套裝妮莫＆吼叫尾",
    "short": "美極套裝妮莫",
    "mon": "吼叫尾",
    "type": "fairy",
    "weak": "poison",
    "role": "strikeP",
    "rarity": 5,
    "category": "master",
    "exRole": "sprint",
    "tags": [
      "妖精",
      "帕底亞",
      "勁敵",
      "美極套裝",
      "冠軍"
    ],
    "themeSkills": [
      {
        "tag": "妖精",
        "type": "fairy",
        "atk": 30
      },
      {
        "tag": "帕底亞",
        "atk": 8
      },
      {
        "tag": "勁敵",
        "atk": 8
      },
      {
        "tag": "美極套裝",
        "atk": 9
      },
      {
        "tag": "冠軍",
        "atk": 8
      }
    ],
    "stats": {
      "hp": [
        106,
        184,
        259,
        556,
        620,
        684,
        876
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
        10,
        27,
        42,
        108,
        120,
        132,
        168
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
        14,
        34,
        52,
        118,
        134,
        150,
        198
      ],
      "spe": [
        16,
        62,
        104,
        269,
        305,
        341,
        449
      ]
    },
    "moves": [
      {
        "id": 6075,
        "name": "威勢猛烈之嬉鬧",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無攻擊必定會命中。降低對手的攻擊和防禦１階段。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "fairy",
        "cat": "phys",
        "power": 150,
        "acc": 0,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1
          }
        ],
        "notes": "開放條件「自己使出１次招式時」引擎不限制，一律當作已開放（封印條件為無，與既有同類招式的寫法相同）；攻擊必定會命中（引擎本來就當作命中）。"
      },
      {
        "id": 19170,
        "name": "驅勁能量",
        "desc": "分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "self"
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
        "id": 12891,
        "name": "來場最棒的對戰吧！",
        "desc": "提高自己的攻擊６階段。提高自己的速度４階段。",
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
            "stat": "spe",
            "n": 4
          }
        ]
      }
    ],
    "sync": {
      "id": 105800,
      "name": "充滿野性的感覺真棒之嬉鬧",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fairy",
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
        "id": 28012401,
        "name": "帕底亞的鬥志",
        "desc": "提高我方全體拍組的物理招式威力２０％。減輕我方全體拍組受到物理招式攻擊時的傷害２５％。當我方隊伍中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "帕底亞",
            "cap": 0.5,
            "cat": "phys"
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 25010101,
        "name": "古代的戰吼",
        "desc": "當自己使出「驅勁能量」或我方將天氣變成日照強烈時，會提高自己的下次物理招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "moveId": 19170,
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              }
            ]
          },
          {
            "on": "teamSetWeather",
            "if": {
              "k": "setField",
              "key": "sunny"
            },
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 99018001,
        "name": "活潑又開朗的學生會長",
        "desc": "在寶可夢使出變化招式時，會讓發動拍組招式所需的行動數減少１次。在寶可夢使出變化招式時，會讓我方場地變成帕底亞鬥陣（物理）。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "circle",
                "key": "paldea_phys",
                "name": "帕底亞鬥陣（物理）",
                "cat": "phys",
                "tag": "帕底亞"
              }
            ]
          }
        ],
        "notes": "「寶可夢使出變化招式」只算引擎裡的寶可夢變化招式（大晴天）；驅勁能量在引擎裡算道具類招式，不會觸發。鬥陣等級依隊伍裡帕底亞標籤的拍組數計算。"
      },
      {
        "id": 99018101,
        "name": "收穫多多的攻擊",
        "desc": "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。使出招式攻擊命中時，會幫自己增加１條招式計量槽。",
        "alwaysCritScope": "moveAndSync",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「除了特定情況之外」依既有編碼當作寶可夢招式和拍組招式必定擊中要害（alwaysCritScope）；「使出招式攻擊命中時增加１條招式計量槽」說明沒有機率，當作 100%。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1028910000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028910001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028910002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028910003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028910004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028910005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028910006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028910007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028910008,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028910009,
        "x": 1, "y": 2, "z": -3,
        "energy": 5,
        "orbs": 60,
        "name": "攻擊下降無效",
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
        "cell": 1028910010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "威勢猛烈之嬉鬧：威力+2",
        "kind": "power",
        "moveId": 6075,
        "value": 2
      },
      {
        "cell": 1028910011,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "威勢猛烈之嬉鬧：威力+2",
        "kind": "power",
        "moveId": 6075,
        "value": 2
      },
      {
        "cell": 1028910012,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "威勢猛烈之嬉鬧：威力+2",
        "kind": "power",
        "moveId": 6075,
        "value": 2
      },
      {
        "cell": 1028910013,
        "x": 2, "y": 3, "z": -5,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "畏縮無效",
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
        "cell": 1028910014,
        "x": 3, "y": 3, "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1028910015,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "我方引發天氣／場地／領域時賦予物理增強(１)９",
        "kind": "passive",
        "effect": {
          "id": 17069209,
          "triggers": [
            {
              "on": "teamSetWeather",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            },
            {
              "on": "teamSetTerrain",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            },
            {
              "on": "teamSetZone",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當我方使天氣、場地或領域生效時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1028910016,
        "x": 2, "y": 4, "z": -6,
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
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對這類格子既有的編碼：每提高 1 階攻擊，拍組招式威力 +16.7%，最多 +100%（攻擊 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1028910017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028910018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028910019,
        "x": -3, "y": -1, "z": 4,
        "energy": 5,
        "orbs": 60,
        "name": "麻痺無效",
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1028910020,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028910021,
        "x": -2, "y": -2, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028910022,
        "x": -3, "y": -2, "z": 5,
        "energy": 3,
        "orbs": 36,
        "name": "威勢猛烈之嬉鬧：威力+2",
        "kind": "power",
        "moveId": 6075,
        "value": 2
      },
      {
        "cell": 1028910023,
        "x": -1, "y": -3, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "威勢猛烈之嬉鬧：威力+2",
        "kind": "power",
        "moveId": 6075,
        "value": 2
      },
      {
        "cell": 1028910024,
        "x": -2, "y": -3, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "威勢猛烈之嬉鬧：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 6075,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6075,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1028910025,
        "x": -3, "y": -3, "z": 6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040501,
          "notes": "晴天時回復自己的 HP 不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1028910026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "晴天時攻擊時攻擊防禦下降９",
        "kind": "passive",
        "effect": {
          "id": 18117109,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "sunny",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "說明沒有機率，當作 100%。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈且使出招式攻擊成功時，會降低對手的攻擊和防禦１階段。"
      },
      {
        "cell": 1028910027,
        "x": -2, "y": -4, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "帕底亞鬥陣（物理）時拍組招式威力↑９",
        "kind": "passive",
        "effect": {
          "id": 16017909,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "circle",
                "key": "paldea_phys"
              }
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當我方場地為帕底亞鬥陣（物理）時，會提高拍組招式的威力。"
      },
      {
        "cell": 1028910028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028910029,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028910030,
        "x": 2, "y": -2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028910031,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028910032,
        "x": 3, "y": -3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "驅勁能量：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19170,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19170,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19170,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這個招式不是一般的寶可夢招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028910033,
        "x": 2, "y": -3, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "來場最棒的對戰吧！：招式後附帶回復９",
        "kind": "passive",
        "moveId": 12891,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復的持續 HP 效果不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1028910034,
        "x": 1, "y": -3, "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "鬥陣時異常無效",
        "kind": "passive",
        "effect": {
          "id": 17014001,
          "notes": "「我方場地為任一鬥陣時不會陷入異常狀態」是有條件的免疫，引擎只有無條件的 immune，未編碼（只影響我方受到的狀態，不影響輸出）。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，不會陷入異常狀態。"
      },
      {
        "cell": 1028910035,
        "x": 3, "y": -4, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1028910036,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢使出變化招式時下次不消耗計量槽９",
        "kind": "passive",
        "effect": {
          "id": 17060709,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "只算引擎裡的寶可夢變化招式（大晴天）；驅勁能量在引擎裡算道具類招式，不會觸發。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1028910037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028910038,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028910039,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028910040,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028910041,
        "x": -3, "y": 3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "來場最棒的對戰吧！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12891,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12891,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12891,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這個招式不是一般的寶可夢招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028910042,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "晴天時妨害狀態無效",
        "kind": "passive",
        "effect": {
          "id": 17011501,
          "notes": "「晴天時不會陷入畏縮、混亂、束縛」是有條件的免疫，引擎只有無條件的 immune，未編碼（只影響我方受到的狀態，不影響輸出）。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1028910043,
        "x": -1, "y": 3, "z": -2,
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
        "cell": 1028910044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "晴天時威力提升５",
        "kind": "passive",
        "effect": {
          "id": 13011105,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "sunny"
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高招式的威力。"
      },
      {
        "cell": 1028910045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後招式次數回復１",
        "kind": "passive",
        "effect": {
          "id": 16020101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19170,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "moveId": 241,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "回復使用次數有限的兩個招式：驅勁能量、大晴天。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1028910046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "充滿野性的感覺真棒之嬉鬧：威力+25",
        "kind": "power",
        "moveId": 105800,
        "value": 25
      },
      {
        "cell": 1028910047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "充滿野性的感覺真棒之嬉鬧：威力+25",
        "kind": "power",
        "moveId": 105800,
        "value": 25
      },
      {
        "cell": 1028910048,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "首次上場時計數加速３",
        "kind": "passive",
        "effect": {
          "id": 15010103,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "syncCd",
                  "n": -3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少３次。"
      },
      {
        "cell": 1028910049,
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
        ]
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
        ]
      },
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
        "notes": "等級 4 → +40%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
      }
    ],
    "notes": [
      "Trainer 表 role 0、PoMaTools exRole 4：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeP、exRole sprint。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，ScoutPickup 把這組列為 MasterFair 搜尋的精選（美極套裝），故為大師。",
      "威勢猛烈之嬉鬧的開放條件（自己使出１次招式時）沒有封印條件，引擎一律當作已開放。",
      "被動「活潑又開朗的學生會長」「寶可夢使出變化招式時」只算引擎裡的寶可夢變化招式（大晴天）；驅勁能量和訓練家招式在引擎裡不算，不會觸發這類被動（石盤「寶可夢使出變化招式時下次不消耗計量槽９」同理）。",
      "石盤「晴天時ＨＰ回復１」「招式後附帶回復９」只影響我方 HP，未模擬；「鬥陣時異常無效」「晴天時妨害狀態無效」是有條件的免疫，引擎只有無條件的 immune，未編碼（只影響我方受到的狀態，不影響輸出）。",
      "「依攻擊升幅拍組招式↑」沿用引擎的既有編碼（每階 16.7%，最多 +100%）；「晴天時威力提升５」「晴天時寶可夢招式及拍組招式↑Ｇ３」「帕底亞鬥陣（物理）時拍組招式威力↑９」依等級 × 10% 的通用規則，遊戲資料沒有直接寫數字。",
      "「招式後招式次數回復」掛在道具招式或訓練家招式上，依規則用 afterTrainer 加 moveId；30% 機率依「有機率的追加效果」設定。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用潛能餅乾（itemId 540000000505，PotentialLot 707004 三選一）；「晴天時拍組招式威力提升４」為美極套裝妮莫專用潛能餅乾（itemId 540000000063）。",
      "沒有極巨化、超級進化或超覺醒資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
