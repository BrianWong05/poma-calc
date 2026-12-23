/* 竹蘭＆烈咬陸鯊 — 來源：brybry 遊戲資料表（trainerId 10091000000，2026-12-14 取得，首次推出 2020-01-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10091000000",
    "releaseDate": "2020-01-01",
    "name": "竹蘭＆烈咬陸鯊",
    "short": "竹蘭（烈咬陸鯊）",
    "mon": "烈咬陸鯊",
    "type": "ground",
    "weak": "ice",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "地面",
      "神奧",
      "冠軍",
      "漣漪鎮",
      "研究者"
    ],
    "themeSkills": [
      {"tag": "地面", "type": "ground", "atk": 30},
      {"tag": "神奧", "atk": 8},
      {"tag": "冠軍", "atk": 8},
      {"tag": "漣漪鎮", "atk": 9},
      {"tag": "研究者", "atk": 9}
    ],
    "stats": {
      "hp": [
        108,
        175,
        238,
        491,
        547,
        603,
        771
      ],
      "atk": [
        22,
        70,
        115,
        291,
        331,
        371,
        491
      ],
      "def": [
        12,
        33,
        51,
        128,
        144,
        160,
        208
      ],
      "spa": [
        13,
        32,
        50,
        116,
        128,
        140,
        176
      ],
      "spd": [
        10,
        30,
        48,
        125,
        141,
        157,
        205
      ],
      "spe": [
        21,
        68,
        113,
        289,
        325,
        361,
        469
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 120,
      "spa": 100,
      "spd": 100,
      "spe": 100
    },
    "moves": [
      {
        "id": 660,
        "name": "跺腳",
        "desc": "當自己上次使出的招式失敗時，威力會變成２倍。",
        "group": "move",
        "type": "ground",
        "cat": "phys",
        "power": 44,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "requires": {
          "k": "notMega"
        },
        "requiresLabel": "超級進化後換成地震",
        "hideWhenUnavailable": true,
        "powerIf": [
          {
            "cond": "lastMoveFailed",
            "mult": 2,
            "label": "上次招式失敗"
          }
        ],
        "notes": "「當自己上次使出的招式失敗時，威力會變成２倍」以 powerIf lastMoveFailed 表示：自己上一次使出的寶可夢招式（含同步招式，不含拍組招式、極巨化招式、訓練家招式、道具）沒有命中時威力 ×2。超級進化後第 1 招換成地震（MonsterVariation form 1 的 move1Id 是 89）。"
      },
      {
        "id": 19010,
        "name": "力量強化",
        "desc": "提高自己的攻擊２階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 2
          }
        ]
      },
      {
        "id": 89,
        "name": "地震",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "ground",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 10910,
        "name": "愉快的對戰！",
        "desc": "提高自己的速度和擊中要害率１階段。當天氣為沙暴時，則提高２階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 1,
            "if": { "k": "not", "of": { "k": "weather", "key": "sandstorm" } }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 1,
            "if": { "k": "not", "of": { "k": "weather", "key": "sandstorm" } }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 2,
            "if": {
              "k": "weather",
              "key": "sandstorm"
            }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2,
            "if": {
              "k": "weather",
              "key": "sandstorm"
            }
          }
        ],
        "notes": "「提高自己的速度和擊中要害率１階段。當天氣為沙暴時，則提高２階段」：沙暴時的 2 階取代 1 階，兩個階數用相反的條件分開寫，速度只算一次能力提高（allyStatUp）。"
      },
      {
        "id": 163,
        "name": "劈開",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "ground",
        "cat": "phys",
        "power": 50,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "critStage": 1,
        "requires": {
          "k": "mega"
        },
        "requiresLabel": "需要超級進化",
        "hideWhenUnavailable": true,
        "notes": "超級進化後第 3 招由地震換成劈開（MonsterVariation form 1 的 move3Id 是 163）；地震在兩個形態都有，所以編成地震常駐、跺腳限超級進化前、劈開限超級進化後。劈開本來是一般屬性，超級烈咬陸鯊多了被動「地面屬性替換」（MonsterVariation passive3Id 13050801），已直接編成地面屬性。"
      }
    ],
    "sync": {
      "id": 60800,
      "name": "探究神話真相之地震",
      "desc": "變成超級烈咬陸鯊直到對戰結束。",
      "group": "sync",
      "type": "ground",
      "cat": "phys",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "notes": "變成超級烈咬陸鯊：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。"
    },
    "max": null,
    "passives": [
      {
        "id": 18040502,
        "name": "寶可夢出招後速度↑２",
        "desc": "在寶可夢使出招式時，有３０％的機率會提高自己的速度１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spe",
                "n": 1,
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 13010205,
        "name": "沙暴時威力提升５",
        "desc": "當天氣為沙暴時，會提高招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": {
              "k": "weather",
              "key": "sandstorm"
            }
          }
        ]
      },
      {
        "id": 13050801,
        "name": "地面屬性替換",
        "desc": "一般屬性的招式會變成地面屬性。",
        "notes": "只有超級進化後才有（MonsterVariation form 1 的 passive3Id）：一般屬性的招式變成地面屬性。已直接編在劈開（只在超級進化後可用）的屬性上，引擎沒有屬性替換機制。"
      }
    ],
    "saPassive": {
      "id": 32011701,
      "name": "生於神和的求知之心",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次上場時，會將天氣變成沙暴。自己的速度提高得越多，拍組招式的威力就提高得越多。",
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
          "on": "battleStart",
          "do": [
            {
              "op": "weather",
              "key": "sandstorm",
              "ex": false
            }
          ]
        }
      ],
      "power": [
        {
          "scope": "sync",
          "stat": "spe",
          "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
          "value": 0
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、19021001 首次上場時變成沙暴、16010501 依速度升幅拍組招式↑（官方效果資料 PassiveSkillElement：速度 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%）。"
    },
    "grid": [
      {
        "cell": 1009100000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009100001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009100002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009100003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009100004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009100005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009100006,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009100007,
        "x": 2, "y": 1, "z": -3,
        "name": "跺腳：威力+7",
        "energy": 2,
        "orbs": 24,
        "kind": "power",
        "moveId": 660,
        "value": 7
      },
      {
        "cell": 1009100008,
        "x": 3, "y": 1, "z": -4,
        "name": "劈開：威力+8",
        "energy": 2,
        "orbs": 24,
        "kind": "power",
        "moveId": 163,
        "value": 8
      },
      {
        "cell": 1009100009,
        "x": 1, "y": 2, "z": -3,
        "name": "跺腳：威力+7",
        "energy": 2,
        "orbs": 24,
        "kind": "power",
        "moveId": 660,
        "value": 7
      },
      {
        "cell": 1009100010,
        "x": 2, "y": 2, "z": -4,
        "name": "攻擊+5",
        "energy": 3,
        "orbs": 36,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009100011,
        "x": 3, "y": 2, "z": -5,
        "name": "劈開：威力+8",
        "energy": 2,
        "orbs": 24,
        "kind": "power",
        "moveId": 163,
        "value": 8
      },
      {
        "cell": 1009100012,
        "x": 1, "y": 3, "z": -4,
        "name": "跺腳：威力+7",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 660,
        "value": 7
      },
      {
        "cell": 1009100013,
        "x": 2, "y": 3, "z": -5,
        "name": "跺腳：招式後招式計量槽增加4",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 660,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 660,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009100014,
        "x": 3, "y": 3, "z": -6,
        "name": "劈開：威力+8",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 163,
        "value": 8
      },
      {
        "cell": 1009100015,
        "x": 1, "y": 4, "z": -5,
        "name": "跺腳：攻擊時防禦下降４",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 660,
        "effect": {
          "id": 18040704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 660,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的防禦１階段。"
      },
      {
        "cell": 1009100016,
        "x": 2, "y": 4, "z": -6,
        "name": "劈開：擊中要害時威力提升３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 163,
        "effect": {
          "id": 13010603,
          "power": [
            {
              "scope": "move",
              "moveId": 163,
              "value": 0.3,
              "cond": "crit"
            }
          ]
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1009100017,
        "x": -1, "y": -1, "z": 2,
        "name": "沙暴無效",
        "energy": 3,
        "orbs": 36,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1009100018,
        "x": -2, "y": -1, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009100019,
        "x": -3, "y": -1, "z": 4,
        "name": "力量強化：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 19010,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19010,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19010,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009100020,
        "x": -1, "y": -2, "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009100021,
        "x": -2, "y": -2, "z": 4,
        "name": "沙暴時特防提升",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當天氣為沙暴時，特防會變成１．５倍。"
      },
      {
        "cell": 1009100022,
        "x": -3, "y": -2, "z": 5,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1009100023,
        "x": -1, "y": -3, "z": 4,
        "name": "沙暴時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當天氣為沙暴時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1009100024,
        "x": -2, "y": -3, "z": 5,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1009100025,
        "x": -3, "y": -3, "z": 6,
        "name": "HP+50",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 50
      },
      {
        "cell": 1009100026,
        "x": -1, "y": -4, "z": 5,
        "name": "拍組招式後下次必中要害",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17041401,
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會讓自己變成下次必中要害狀態。"
      },
      {
        "cell": 1009100027,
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
          ]
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，會提高招式的威力。"
      },
      {
        "cell": 1009100028,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009100029,
        "x": 3, "y": -2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009100030,
        "x": 2, "y": -2, "z": 0,
        "name": "地震：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 89,
        "value": 3
      },
      {
        "cell": 1009100031,
        "x": 1, "y": -2, "z": 1,
        "name": "地震：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 89,
        "value": 3
      },
      {
        "cell": 1009100032,
        "x": 3, "y": -3, "z": 0,
        "name": "地震：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 89,
        "value": 3
      },
      {
        "cell": 1009100033,
        "x": 2, "y": -3, "z": 1,
        "name": "探究神話真相之地震：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 60800,
        "value": 25
      },
      {
        "cell": 1009100034,
        "x": 1, "y": -3, "z": 2,
        "name": "地震：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 89,
        "value": 3
      },
      {
        "cell": 1009100035,
        "x": 3, "y": -4, "z": 1,
        "name": "依速度升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13012301,
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13012301）：自己的速度每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1009100036,
        "x": 2, "y": -4, "z": 2,
        "name": "地震：招式後招式計量槽增加4",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 89,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 89,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009100037,
        "x": -2, "y": 1, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009100038,
        "x": -3, "y": 2, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009100039,
        "x": -2, "y": 2, "z": 0,
        "name": "愉快的對戰！：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 10910,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10910,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10910,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009100040,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1009100041,
        "x": -3, "y": 3, "z": 0,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1009100042,
        "x": -2, "y": 3, "z": -1,
        "name": "探究神話真相之地震：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 60800,
        "value": 25
      },
      {
        "cell": 1009100043,
        "x": -1, "y": 3, "z": -2,
        "name": "沙暴時招式計量槽加速2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1009100044,
        "x": -3, "y": 4, "z": -1,
        "name": "愉快的對戰！：招式後計數加速3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 10910,
        "effect": {
          "id": 15010603,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10910,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1009100045,
        "x": -2, "y": 4, "z": -2,
        "name": "上場時擊中要害率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18041901,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1009100046,
        "x": 0, "y": 3, "z": -3,
        "name": "探究神話真相之地震：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 60800,
        "value": 25
      },
      {
        "cell": 1009100047,
        "x": 0, "y": -3, "z": 3,
        "name": "探究神話真相之地震：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 60800,
        "value": 25
      },
      {
        "cell": 1009100048,
        "x": -2, "y": 0, "z": 2,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1009100049,
        "x": -3, "y": 1, "z": 2,
        "name": "沙暴時拍組招式提升5",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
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
          ]
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，會提高拍組招式的威力。"
      },
      {
        "cell": 1009100050,
        "x": -3, "y": 0, "z": 3,
        "name": "依攻擊升幅拍組招式↑",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1009100051,
        "x": 2, "y": 0, "z": -2,
        "name": "速度+20",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1009100052,
        "x": 3, "y": 0, "z": -3,
        "name": "效果絕佳時威力提升５",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13010405,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "superEffective"
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1009100053,
        "x": 3, "y": -1, "z": -2,
        "name": "上場時攻擊提升１",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18045901,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會提高自己的攻擊１階段。"
      },
      {
        "cell": 1009100054,
        "x": 0, "y": 2, "z": -2,
        "name": "上場時下次必中要害",
        "energy": 7,
        "orbs": 84,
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
        "cell": 1009100055,
        "x": 0, "y": 4, "z": -4,
        "name": "劈開：擊中要害時威力提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 163,
        "effect": {
          "id": 13010609,
          "power": [
            {
              "scope": "move",
              "moveId": 163,
              "value": 0.9,
              "cond": "crit"
            }
          ]
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1009100056,
        "x": -1, "y": 4, "z": -3,
        "name": "首次拍組招式後防禦下降Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18103902,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會降低對手全體拍組的防禦２階段。"
      },
      {
        "cell": 1009100057,
        "x": 0, "y": -2, "z": 2,
        "name": "沙暴時威力提升２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13010202,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，會提高招式的威力。"
      },
      {
        "cell": 1009100058,
        "x": 0, "y": -4, "z": 4,
        "name": "拍組招式後變成沙暴",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 16011901,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "weather",
                  "key": "sandstorm",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會將天氣變成沙暴。"
      },
      {
        "cell": 1009100059,
        "x": 1, "y": -4, "z": 3,
        "name": "沙暴時間延長5",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 19021905,
          "extends": [
            {
              "field": "weather",
              "key": "sandstorm",
              "sec": 50
            }
          ]
        },
        "encoded": true,
        "desc": "天氣變成沙暴的瞬間在場上時，會延長沙暴的持續時間。"
      },
      {
        "cell": 1800102699,
        "x": -4, "y": 2, "z": 2,
        "name": "探究神話真相之地震：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 60800,
        "value": 30
      },
      {
        "cell": 1800102700,
        "x": -4, "y": 1, "z": 3,
        "name": "探究神話真相之地震：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 60800,
        "value": 30
      },
      {
        "cell": 1800102701,
        "x": -4, "y": 0, "z": 4,
        "name": "探究神話真相之地震：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 60800,
        "value": 30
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
        "notes": "塔專用潛能餅乾（itemId 540000000241，PotentialLot 707004 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000241，PotentialLot 707004 三選一之一）。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強2",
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
        "notes": "塔專用潛能餅乾（itemId 540000000241，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 0；這是舊拍組，Trainer 表沒有 EX 體系欄位，exRole 取 PoMaTools 的 3（hasEX true）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeP、exRole tech。",
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2020-01-01 取自 PoMaTools 的 _startDate（UTC，2020-01-01T06:00:00Z）。",
      "超級進化：拍組招式「探究神話真相之地震」讓烈咬陸鯊超級進化，引擎在第一次拍組招式之前套用 megaScale（MonsterVariation form 1：攻擊、防禦 ×1.2，其餘 ×1）；超級進化後「上場時」類的石盤（上場時攻擊提升１、上場時擊中要害率提升１、上場時下次必中要害）會再觸發一次，「首次上場時」類不會。",
      "超級進化後的招式：第 1 招跺腳→地震、第 3 招地震→劈開（MonsterVariation form 1 的 move1Id 89、move3Id 163）。引擎沒有逐格換招，地震編成常駐、跺腳和劈開用 requires（notMega／mega）區分；超級進化後地震同時佔第 1、3 招的重複位置不影響結果。",
      "超級進化後多了被動「地面屬性替換」（13050801）：劈開（一般屬性）已直接編成地面屬性；超級進化前沒有一般屬性的招式，所以這樣編碼等價。",
      "跺腳「當自己上次使出的招式失敗時，威力會變成２倍」以 powerIf lastMoveFailed 表示（見招式 notes）。",
      "「愉快的對戰！」沙暴時速度和擊中要害率各提高 2 階，取代 1 階（不是再追加 1 階）。",
      "未編碼（只影響我方受到的傷害／HP，不影響輸出）：沙暴無效、沙暴時特防提升（特防變 1.5 倍）、沙暴時ＨＰ回復１。",
      "石盤「沙暴時招式計量槽加速２」依引擎的 gaugeAccel 編碼；「沙暴時間延長５」依規則延長 N×10 秒（50 秒）。",
      "石盤／被動的機率效果（寶可夢出招後速度↑２ 30%、招式後招式計量槽增加４ 50%、攻擊時防禦下降４ 50%、招式後招式次數回復３ 40%、招式後計數加速３ 40%）依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具的石盤依規則用 afterTrainer 加 moveId。",
      "「依速度升幅威力提升」依官方效果資料 13012301，招式每階 +5%、最多 +30%。「依攻擊升幅拍組招式↑」和超覺醒被動的「依速度升幅拍組招式↑」依官方效果資料 16010601、16010501 逐階計算。",
      "沙暴時威力提升Ｎ、沙暴時拍組招式提升５、效果絕佳時威力提升５、擊中要害時威力提升３／９ 的百分比依官方效果資料。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用潛能餅乾（itemId 540000000241，PotentialLot 707004 三選一）。",
      "沒有極巨化或太晶化資料（PoMaTools features 的 dynamax、tera 都是 false）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
