/* 奇巴納＆鋁鋼龍 — 來源：brybry 遊戲資料表（trainerId 10257000000，2026-12-14 取得，首次推出 2021-04-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10257000000",
    "releaseDate": "2021-04-28",
    "name": "奇巴納＆鋁鋼龍",
    "short": "奇巴納",
    "mon": "鋁鋼龍",
    "type": "steel",
    "weak": "fighting",
    "role": "strikeS",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "鋼",
      "伽勒爾",
      "道館館主",
      "機械愛好者",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "鋼", "type": "steel", "atk": 30},
      {"tag": "伽勒爾", "atk": 8},
      {"tag": "道館館主", "atk": 8},
      {"tag": "機械愛好者", "atk": 9},
      {"tag": "鬥志昂揚", "atk": 9}
    ],
    "stats": {
      "hp": [
        110,
        204,
        294,
        646,
        722,
        798,
        1026
      ],
      "atk": [
        12,
        64,
        112,
        310,
        350,
        390,
        510
      ],
      "def": [
        15,
        32,
        47,
        113,
        125,
        137,
        173
      ],
      "spa": [
        22,
        74,
        122,
        320,
        360,
        400,
        520
      ],
      "spd": [
        6,
        20,
        32,
        87,
        99,
        111,
        147
      ],
      "spe": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ]
    },
    "moves": [
      {
        "id": 796,
        "name": "鐵蹄光線",
        "desc": "受到自己最大ＨＰ的５０％的傷害。在攻擊失敗時，也會受到傷害。",
        "group": "move",
        "type": "steel",
        "cat": "spec",
        "power": 199,
        "acc": 95,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "loseMaxHp",
            "percent": 5
          }
        ],
        "onMiss": [
          {
            "op": "loseMaxHp",
            "percent": 5
          }
        ],
        "notes": "「受到自己最大ＨＰ的５０％的傷害」：本被動「減輕反衝傷害９」只留下 10%（官方數值），所以寫 5。石盤「反衝傷害無效９」點了就不扣。"
      },
      {
        "id": 406,
        "name": "龍之波動",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "dragon",
        "cat": "spec",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 157,
        "name": "岩崩",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 105,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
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
        "id": 12570,
        "name": "非贏不可！",
        "desc": "提高自己的擊中要害率２階段。讓自己變成下次效果絕佳威力提升狀態。讓自己變成下次計量槽消耗０狀態。讓自己變成附帶回復狀態。降低自己的特防１階段。",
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
            "stat": "crit",
            "n": 2
          },
          {
            "op": "seNext",
            "who": "self"
          },
          {
            "op": "freeNext",
            "who": "self"
          },
          {
            "op": "note",
            "text": "自己變成附帶回復狀態（未模擬）"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -1
          }
        ]
      }
    ],
    "sync": {
      "id": 82000,
      "name": "盡情大鬧將對手捲到雲端之鐵蹄光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "steel",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 13020409,
        "name": "減輕反衝傷害９",
        "desc": "當使出的招式有反衝效果時，會減輕反衝對自己所造成的傷害。",
        "notes": "已經算進鐵蹄光線的 loseMaxHp。"
      },
      {
        "id": 18093304,
        "name": "上場時攻擊特攻提升４",
        "desc": "上場時，會提高自己的攻擊和特攻４階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 4
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 4
              }
            ]
          }
        ]
      },
      {
        "id": 15010101,
        "name": "首次上場時計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。",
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
      }
    ],
    "saPassive": {
      "id": 32016301,
      "name": "馭龍至尊",
      "desc": "在寶可夢首次使出招式時，會將天氣變成沙暴。天氣變成沙暴的瞬間在場上時，會延長沙暴的持續時間。當我方使天氣生效時，會提高自己的下次特殊招式威力增強２階段。",
      "triggers": [
        {
          "on": "afterMove",
          "firstForTrigger": true,
          "do": [
            {
              "op": "weather",
              "key": "sandstorm",
              "ex": false
            }
          ]
        },
        {
          "on": "teamSetWeather",
          "do": [
            {
              "op": "upNext",
              "n": 2,
              "cat": "spec",
              "who": "self"
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "weather",
          "key": "sandstorm",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：19052801 寶可夢首次出招後變成沙暴（afterMove + firstForTrigger，在第一招的傷害之後才變成沙暴）、19021903 沙暴時間延長３（階級 × 10 秒＝30 秒）、17076909 我方引發天氣時賦予特殊增強(２)９（teamSetWeather：我方任一對使天氣生效時，自己下次特殊招式威力增強 +2 階，包含自己設的沙暴；９ → 100%）。"
    },
    "grid": [
      {
        "cell": 1025700000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025700001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025700002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025700003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025700004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025700005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025700006,
        "x": 1, "y": 1, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025700007,
        "x": 2, "y": 1, "z": -3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025700008,
        "x": 3, "y": 1, "z": -4,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025700009,
        "x": 1, "y": 2, "z": -3,
        "name": "鐵蹄光線：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 796,
        "value": 3
      },
      {
        "cell": 1025700010,
        "x": 2, "y": 2, "z": -4,
        "name": "鐵蹄光線：命中率+5",
        "energy": 4,
        "orbs": 48,
        "kind": "accuracy",
        "moveId": 796,
        "value": 5
      },
      {
        "cell": 1025700011,
        "x": 3, "y": 2, "z": -5,
        "name": "鐵蹄光線：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 796,
        "value": 3
      },
      {
        "cell": 1025700012,
        "x": 1, "y": 3, "z": -4,
        "name": "鐵蹄光線：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 796,
        "value": 3
      },
      {
        "cell": 1025700013,
        "x": 2, "y": 3, "z": -5,
        "name": "鐵蹄光線：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 796,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 796,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1025700014,
        "x": 3, "y": 3, "z": -6,
        "name": "鐵蹄光線：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 796,
        "value": 3
      },
      {
        "cell": 1025700015,
        "x": 1, "y": 4, "z": -5,
        "name": "反衝傷害無效９",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13070101,
          "noRecoil": true
        },
        "encoded": true,
        "desc": "當使出的招式有反衝效果時，不會受到反衝對自己所造成的傷害。"
      },
      {
        "cell": 1025700016,
        "x": 2, "y": 4, "z": -6,
        "name": "上場時特攻提升２",
        "energy": 12,
        "orbs": 144,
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
        "cell": 1025700017,
        "x": -1, "y": -1, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025700018,
        "x": -2, "y": -1, "z": 3,
        "name": "沙暴無效",
        "energy": 4,
        "orbs": 48,
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1025700019,
        "x": -3, "y": -1, "z": 4,
        "name": "岩崩：威力+4",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 157,
        "value": 4
      },
      {
        "cell": 1025700020,
        "x": -1, "y": -2, "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025700021,
        "x": -2, "y": -2, "z": 4,
        "name": "岩崩：命中率+5",
        "energy": 4,
        "orbs": 48,
        "kind": "accuracy",
        "moveId": 157,
        "value": 5
      },
      {
        "cell": 1025700022,
        "x": -3, "y": -2, "z": 5,
        "name": "岩崩：威力+4",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 157,
        "value": 4
      },
      {
        "cell": 1025700023,
        "x": -1, "y": -3, "z": 4,
        "name": "岩崩：命中率+5",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 157,
        "value": 5
      },
      {
        "cell": 1025700024,
        "x": -2, "y": -3, "z": 5,
        "name": "岩崩：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 157,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 157,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1025700025,
        "x": -3, "y": -3, "z": 6,
        "name": "沙暴時招式計量槽加速３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010403,
          "gaugeAccel": [
            {
              "n": 3,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ],
          "notes": "沙暴時計量槽累積 ×[1＋3×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1025700026,
        "x": -1, "y": -4, "z": 5,
        "name": "沙暴時拍組招式提升５",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011805,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ],
          "notes": "等級 5 → +50%（官方效果資料 16011805）。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，會提高拍組招式的威力。"
      },
      {
        "cell": 1025700027,
        "x": -2, "y": -4, "z": 6,
        "name": "沙暴時威力提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13010203,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ],
          "notes": "等級 3 → +30%（官方效果資料 13010203）。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，會提高招式的威力。"
      },
      {
        "cell": 1025700028,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025700029,
        "x": 3, "y": -2, "z": -1,
        "name": "龍之波動：威力+4",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 406,
        "value": 4
      },
      {
        "cell": 1025700030,
        "x": 2, "y": -2, "z": 0,
        "name": "龍之波動：威力+4",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 406,
        "value": 4
      },
      {
        "cell": 1025700031,
        "x": 1, "y": -2, "z": 1,
        "name": "龍之波動：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 406,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 406,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1025700032,
        "x": 3, "y": -3, "z": 0,
        "name": "寶可夢出招後防禦↑２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18040802,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有３０％的機率會提高自己的防禦１階段。"
      },
      {
        "cell": 1025700033,
        "x": 2, "y": -3, "z": 1,
        "name": "龍之波動：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 406,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 406,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1025700034,
        "x": 1, "y": -3, "z": 2,
        "name": "龍之波動：威力+4",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 406,
        "value": 4
      },
      {
        "cell": 1025700035,
        "x": 3, "y": -4, "z": 1,
        "name": "依防禦升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13012401,
          "power": [
            {
              "scope": "move",
              "stat": "def",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13012401）：自己的防禦每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的防禦提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1025700036,
        "x": 2, "y": -4, "z": 2,
        "name": "拍組招式後要害率提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18047601,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "拍組招式後擊中要害率 +1 階（等級 1，說明沒有寫機率）。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1025700037,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025700038,
        "x": -3, "y": 2, "z": 1,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1025700039,
        "x": -2, "y": 2, "z": 0,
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
        "cell": 1025700040,
        "x": -1, "y": 2, "z": -1,
        "name": "岩崩：威力+4",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 157,
        "value": 4
      },
      {
        "cell": 1025700041,
        "x": -3, "y": 3, "z": 0,
        "name": "上場時下次必中要害",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17041201,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "critNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會讓自己變成下次必中要害狀態。"
      },
      {
        "cell": 1025700042,
        "x": -2, "y": 3, "z": -1,
        "name": "非贏不可！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12570,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12570,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12570,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1025700043,
        "x": -1, "y": 3, "z": -2,
        "name": "上場時命中率提升１",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18090101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "acc",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的命中率１階段。"
      },
      {
        "cell": 1025700044,
        "x": -3, "y": 4, "z": -1,
        "name": "上場時下次計量槽消耗０",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17043101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1025700045,
        "x": -2, "y": 4, "z": -2,
        "name": "上場時下次效果絕佳威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17043701,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1025700046,
        "x": 0, "y": 3, "z": -3,
        "name": "盡情大鬧將對手捲到雲端之鐵蹄光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 82000,
        "value": 25
      },
      {
        "cell": 1025700047,
        "x": 0, "y": -3, "z": 3,
        "name": "盡情大鬧將對手捲到雲端之鐵蹄光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 82000,
        "value": 25
      },
      {
        "cell": 1025700048,
        "x": 0, "y": 2, "z": -2,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1025700049,
        "x": 0, "y": 4, "z": -4,
        "name": "攻擊時速度下降２階段９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18102909,
          "triggers": [
            {
              "on": "afterAttackHit",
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
          "notes": "等級 9 的「攻擊時…」說明沒有寫機率，編成 100%。對手速度不影響傷害。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度２階段。"
      },
      {
        "cell": 1025700050,
        "x": -1, "y": 4, "z": -3,
        "name": "依對手速度降幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 16011301,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16011301），對手速度 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1025700051,
        "x": 0, "y": -2, "z": 2,
        "name": "上場時攻擊提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18045902,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1025700052,
        "x": 0, "y": -4, "z": 4,
        "name": "天氣變化時寶可夢招式及拍組招式↑３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 13016303,
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.3,
              "cond": {
                "k": "weather"
              }
            }
          ],
          "notes": "「只有在天氣變化時」：依官方日文「天気が変化しているときだけ」指有任一天氣生效的期間（cond weather，不限種類）；等級 3 → +30%（官方效果資料 13016303）。"
        },
        "encoded": true,
        "desc": "只有在天氣變化時，會提高招式的威力。只有在天氣變化時，會提高拍組招式的威力。"
      },
      {
        "cell": 1025700053,
        "x": 1, "y": -4, "z": 3,
        "name": "首次拍組招式後變成沙暴",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 19021301,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "weather",
                  "key": "sandstorm",
                  "ex": false
                }
              ]
            }
          ],
          "notes": "首次使出拍組招式時把天氣變成沙暴（afterSync + first）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將天氣變成沙暴。"
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "arcLucky13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "arcLucky13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ]
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "arcLucky17047302",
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
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2021-04-28 取自 PoMaTools 的 _startDate（UTC，2021-04-28T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準（體系 strikeS、EX 體系 tech、★5）；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪，立繪不影響計算。",
      "鐵蹄光線的反衝傷害（自己最大ＨＰ的５０％）、被動「減輕反衝傷害９」「反衝傷害無效９」只影響自己的 HP，不影響輸出，未模擬。",
      "「非贏不可！」的附帶回復狀態只影響 HP，只記在紀錄裡；其餘（擊中要害率提高２階段、下次效果絕佳威力提升、下次計量槽消耗０、特防降低１階段）照說明編碼。",
      "超覺醒被動「馭龍至尊」：首次寶可夢招式後的沙暴以 afterMove + firstForTrigger 表示（第一招的傷害在沙暴生效之前）；沙暴延長３＝30 秒、我方使天氣生效時下次特殊招式威力增強 2 階，都已編碼。",
      "沙暴時威力提升３／沙暴時拍組招式提升５／擊中要害時威力提升等百分比依官方效果資料；機率類被動（招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%、寶可夢出招後防禦↑２ 30%）依進階設定「有機率的追加效果」處理（預設當作沒發生）。「依防禦升幅威力提升」依官方效果資料 13012401，招式每階 +5%、最多 +30%。「依對手速度降幅拍組招式↑」依官方效果資料 16011301 逐階計算。",
      "石盤「天氣變化時寶可夢招式及拍組招式↑３」：條件依官方日文「天気が変化しているときだけ」指有任一天氣生效的期間（cond weather）；+30% 依官方效果資料。",
      "未編碼（只影響我方 HP／受到的傷害）：被動「減輕反衝傷害９」、石盤「反衝傷害無效９」「沙暴無效」。",
      "「效果絕佳時威力提升５」「擊中要害時威力提升３」的百分比依官方效果資料。專屬幸運技能來自 PotentialLot 707004 三選一（itemId 540000000301）。",
      "沒有超級進化、極巨化、太晶化等形態資料（PoMaTools features 全為 false）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
