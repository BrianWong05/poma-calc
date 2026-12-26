/* 北尚＆龍頭地鼠 — 來源：brybry 遊戲資料表（trainerId 10108000000，2026-12-14 取得，首次推出 2021-06-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10108000000",
    "releaseDate": "2021-06-30",
    "name": "北尚＆龍頭地鼠",
    "short": "北尚",
    "mon": "龍頭地鼠",
    "type": "ground",
    "weak": "water",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "地面",
      "合眾",
      "對戰設施的強者",
      "組隊對戰"
    ],
    "themeSkills": [
      {"tag": "地面", "hp": 60},
      {"tag": "合眾", "hp": 13},
      {"tag": "對戰設施的強者", "hp": 13},
      {"tag": "組隊對戰", "hp": 15}
    ],
    "stats": {
      "hp": [
        89,
        170,
        248,
        556,
        620,
        684,
        876
      ],
      "atk": [
        9,
        35,
        59,
        158,
        178,
        198,
        258
      ],
      "def": [
        18,
        48,
        75,
        185,
        209,
        233,
        305
      ],
      "spa": [
        12,
        46,
        79,
        211,
        239,
        267,
        351
      ],
      "spd": [
        20,
        51,
        81,
        202,
        226,
        250,
        322
      ],
      "spe": [
        13,
        53,
        92,
        246,
        278,
        310,
        406
      ]
    },
    "moves": [
      {
        "id": 189,
        "name": "擲泥",
        "desc": "降低對手的命中率１階段。",
        "group": "move",
        "type": "ground",
        "cat": "spec",
        "power": 13,
        "acc": 90,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -1,
            "chance": 1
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
        "id": 201,
        "name": "沙暴",
        "desc": "會將天氣變成沙暴。",
        "group": "move",
        "type": "rock",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "sandstorm",
            "ex": false
          }
        ]
      },
      {
        "id": 11080,
        "name": "特快車進站！",
        "desc": "提高我方全體拍組的攻擊１階段。提高我方全體拍組的擊中要害率２階段。當天氣為沙暴時，會讓我方全體拍組變成下次計量槽消耗０狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
          },
          {
            "op": "freeNext",
            "who": "allies",
            "if": {
              "k": "weather",
              "key": "sandstorm"
            }
          }
        ]
      }
    ],
    "sync": {
      "id": 81500,
      "name": "全力出發前進之直衝鑽",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ground",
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
        "id": 18093909,
        "name": "沙暴時寶可夢出招後速度↑Ｇ９",
        "desc": "當天氣為沙暴且在寶可夢使出招式時，會提高我方全體拍組的速度１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "if": {
              "k": "weather",
              "key": "sandstorm"
            },
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 1
              }
            ]
          }
        ],
        "notes": "北尚自己的寶可夢使出招式後，若天氣為沙暴，我方全體速度 +1 階（afterMove 只在自己出招時觸發）；９ → 100%，說明沒有寫機率。"
      },
      {
        "id": 18094102,
        "name": "寶可夢首次使出變化招式後攻擊特攻提升Ｇ２",
        "desc": "在寶可夢使出的變化招式首次成功時，會提高我方全體拍組的攻擊和特攻２階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "requireHit": true,
            "firstForTrigger": true,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "atk",
                "n": 2
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spa",
                "n": 2
              }
            ]
          }
        ],
        "notes": "寶可夢使出的變化招式首次成功時，全隊攻擊和特攻 +2 階（afterMove + cat status + firstForTrigger）。"
      },
      {
        "id": 23010401,
        "name": "沙暴無效＆防禦特防提升",
        "desc": "不會受到沙暴所造成的傷害。當天氣為沙暴時，防禦和特防會變成１．３倍。",
        "notCounted": "不會受到沙暴的傷害、防禦和特防變成１．３倍：不計算我方受到的傷害。",
        "notes": "引擎的 statMultiplier 只支援攻擊、特攻和速度。"
      }
    ],
    "saPassive": {
      "id": 32012401,
      "name": "黑色的地下鐵總管",
      "desc": "在寶可夢使出變化招式時，會讓發動拍組招式所需的行動數減少１次。天氣變成沙暴的瞬間在場上時，會延長沙暴的持續時間。首次使出拍組招式時，會幫自己的招式的使用次數回復１次。",
      "triggers": [
        {
          "on": "afterMove",
          "cat": "status",
          "do": [
            {
              "op": "syncCd",
              "n": -1
            }
          ]
        },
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
      "extends": [
        {
          "field": "weather",
          "key": "sandstorm",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：15013409 寶可夢使出變化招式時計數加速９（afterMove + cat status，９ → 100%；傷藥是道具招式、特快車進站！是訓練家招式，都不算寶可夢的變化招式）、19021903 沙暴時間延長３（階級 × 10 秒＝30 秒）。16020101 首次拍組招式後招式次數回復１：「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。這組是沙暴、傷藥、特快車進站！各回復 1 次。"
    },
    "grid": [
      {
        "cell": 1010800000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010800001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010800002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010800003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010800004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010800005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010800006,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010800007,
        "x": 2, "y": 1, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010800008,
        "x": 1, "y": 2, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010800009,
        "x": 3, "y": 1, "z": -4,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010800010,
        "x": 2, "y": 2, "z": -4,
        "name": "擲泥：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 189,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 189,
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
        "cell": 1010800011,
        "x": 1, "y": 3, "z": -4,
        "name": "擲泥：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 189,
        "value": 4
      },
      {
        "cell": 1010800012,
        "x": 3, "y": 2, "z": -5,
        "name": "擲泥：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 189,
        "value": 4
      },
      {
        "cell": 1010800013,
        "x": 2, "y": 3, "z": -5,
        "name": "擲泥：命中率+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 189,
        "value": 5
      },
      {
        "cell": 1010800014,
        "x": 1, "y": 4, "z": -5,
        "name": "對手失敗時招式計量槽↑１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12020901,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1010800015,
        "x": 3, "y": 3, "z": -6,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1010800016,
        "x": 2, "y": 4, "z": -6,
        "name": "擲泥：寶可夢招式下降Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 189,
        "effect": {
          "id": 18091702,
          "spreadMoveDrop": { "chance": 0.3 }
        },
        "encoded": true,
        "desc": "在寶可夢使出招式降低對手的能力時，有３０％的機率會讓降低能力的對象變成對手全體拍組。"
      },
      {
        "cell": 1010800017,
        "x": -2, "y": 0, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010800018,
        "x": -3, "y": 0, "z": 3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010800019,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010800020,
        "x": -2, "y": -1, "z": 3,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1010800021,
        "x": -3, "y": -1, "z": 4,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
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
        "cell": 1010800022,
        "x": -1, "y": -2, "z": 3,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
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
        "cell": 1010800023,
        "x": -2, "y": -2, "z": 4,
        "name": "上場時防禦特防提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18094801,
          "triggers": [
            {
              "on": "battleStart",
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
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的防禦和特防１階段。"
      },
      {
        "cell": 1010800024,
        "x": -3, "y": -2, "z": 5,
        "name": "傷藥：招式後招式次數回復３",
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
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010800025,
        "x": -1, "y": -3, "z": 4,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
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
        "cell": 1010800026,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010800027,
        "x": 2, "y": -3, "z": 1,
        "name": "擲泥：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 189,
        "value": 4
      },
      {
        "cell": 1010800028,
        "x": 1, "y": -3, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010800029,
        "x": 3, "y": -4, "z": 1,
        "name": "擲泥：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 189,
        "value": 4
      },
      {
        "cell": 1010800030,
        "x": 2, "y": -4, "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010800031,
        "x": 1, "y": -4, "z": 3,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1010800032,
        "x": 3, "y": -5, "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010800033,
        "x": 2, "y": -5, "z": 3,
        "name": "沙暴時寶可夢出招後防禦特防提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18094901,
          "triggers": [
            {
              "on": "afterMove",
              "if": {
                "k": "weather",
                "key": "sandstorm"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1,
                  "chance": 0.2
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1,
                  "chance": 0.2,
                  "sameRoll": true
                }
              ]
            }
          ],
          "notes": "沙暴時寶可夢出招後 20% 機率提高自己的防禦和特防 1 階，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴且在寶可夢使出招式時，有２０％的機率會提高自己的防禦和特防１階段。"
      },
      {
        "cell": 1010800034,
        "x": 1, "y": -5, "z": 4,
        "name": "沙暴：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 201,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 201,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 201,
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
        "cell": 1010800035,
        "x": 3, "y": -6, "z": 3,
        "name": "沙暴時ＨＰ回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17040901,
          "notes": "沙暴時每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為沙暴時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1010800036,
        "x": 2, "y": -6, "z": 4,
        "name": "沙暴時攻擊時命中率下降４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18095004,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "weather",
                "key": "sandstorm"
              },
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
          ],
          "notes": "沙暴時攻擊成功 50% 機率降低對手命中率 1 階，依「有機率的追加效果」設定（預設當作沒發生）；對手命中率不影響輸出。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴且使出招式攻擊成功時，有５０％的機率會降低對手的命中率１階段。"
      },
      {
        "cell": 1010800037,
        "x": -2, "y": 2, "z": 0,
        "name": "擲泥：命中率+5",
        "energy": 2,
        "orbs": 24,
        "kind": "accuracy",
        "moveId": 189,
        "value": 5
      },
      {
        "cell": 1010800038,
        "x": -1, "y": 2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010800039,
        "x": -3, "y": 3, "z": 0,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1010800040,
        "x": -2, "y": 3, "z": -1,
        "name": "特快車進站！：招式後招式次數回復３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 11080,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11080,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11080,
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
        "cell": 1010800041,
        "x": -1, "y": 3, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010800042,
        "x": -3, "y": 4, "z": -1,
        "name": "速度+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1010800043,
        "x": -2, "y": 4, "z": -2,
        "name": "首次拍組招式後計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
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
          ],
          "notes": "首次使出拍組招式時倒數 −1（引擎先把倒數重設成起始值，再觸發 afterSync，所以這個 −1 會保留）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1010800044,
        "x": -1, "y": 4, "z": -3,
        "name": "拍組招式後解除異常狀態",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17030601,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "cure",
                  "who": "self",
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
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會解除自己的異常狀態。"
      },
      {
        "cell": 1010800045,
        "x": -3, "y": 5, "z": -2,
        "name": "無傷上場時挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿時上場會變成挺住狀態：只影響我方 HP，引擎沒有對應條件，未編碼。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1010800046,
        "x": 0, "y": 3, "z": -3,
        "name": "全力出發前進之直衝鑽：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 81500,
        "value": 25
      },
      {
        "cell": 1010800047,
        "x": 0, "y": -3, "z": 3,
        "name": "全力出發前進之直衝鑽：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 81500,
        "value": 25
      },
      {
        "cell": 1010800048,
        "x": 0, "y": 2, "z": -2,
        "name": "防禦下降無效",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1010800049,
        "x": 0, "y": 4, "z": -4,
        "name": "沙暴時攻擊時攻擊下降９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18099009,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "weather",
                "key": "sandstorm"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "沙暴時攻擊成功降低對手攻擊 1 階；等級 9 說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴且使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1010800050,
        "x": -2, "y": 5, "z": -3,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1010800051,
        "x": 0, "y": -2, "z": 2,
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
        "cell": 1010800052,
        "x": 0, "y": -4, "z": 4,
        "name": "沙暴：招式後附帶回復Ｇ",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 201,
        "effect": {
          "id": 17043001,
          "notes": "招式成功時讓我方全體變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1010800053,
        "x": -2, "y": -3, "z": 5,
        "name": "被攻擊時招式計量槽增加９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 12020409,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會幫自己增加１條招式計量槽。"
      }
    ],
    "luckyExclusive": [
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "arcLucky11011109",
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "key": "arcLucky17087201",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ]
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "key": "arcLucky17087303",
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
        ]
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2021-06-30 取自 PoMaTools 的 _startDate（UTC，2021-06-30T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準（體系 support、EX 體系 tech、★5）；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪，立繪不影響計算。",
      "招式：擲泥「降低對手的命中率１階段」說明沒有機率，編成 100%；傷藥（Move.user 為寶可夢、u3=2）是道具招式，回復量用 healMaxHp 表示；特快車進站！在沙暴時才讓我方全體下次計量槽消耗０（用 if weather sandstorm 判斷）。",
      "超覺醒被動「黑色的地下鐵總管」：寶可夢使出變化招式時拍組倒數 −1、沙暴時間延長３（30 秒）已編碼；「首次使出拍組招式時招式次數回復１次」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（和 PasioNavi 一樣）。",
      "被動「沙暴無效＆防禦特防提升」（防禦和特防×１．３、沙暴無效）只影響防禦面，不影響輸出，未編碼。",
      "機率類被動依進階設定「有機率的追加效果」處理（預設當作沒發生）：招式後招式計量槽增加３ 40%、招式後招式次數回復２／３ 30%／40%、沙暴時寶可夢出招後防禦特防提升１ 20%、沙暴時攻擊時命中率下降４ 50%（機率值取自 MoveAndPassiveSkillDigit）。",
      "未編碼（只影響我方 HP／受到的傷害，或引擎沒有對應機制）：HP 回復量增加、無傷上場時挺住、擊中要害無效、沙暴時ＨＰ回復、招式後附帶回復Ｇ。拍組招式後解除異常狀態用引擎的 cure 表示。",
      "專屬幸運技能來自 PotentialLot 707005 三選一（itemId 540000000310）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、拍組招式增強Ｇ３。",
      "沒有超級進化、極巨化、太晶化等形態資料（PoMaTools features 全為 false）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
