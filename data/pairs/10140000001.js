/* 坂木＆鑽角犀獸 — 來源：brybry 遊戲資料表（trainerId 10140000001，2026-12-14 取得，首次推出 2023-09-06）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10140000001",
    "releaseDate": "2023-09-06",
    "name": "坂木＆鑽角犀獸",
    "short": "坂木",
    "mon": "鑽角犀獸",
    "type": "ground",
    "weak": "grass",
    "role": "field",
    "exRole": "strikeP",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "地面",
      "關都",
      "邪惡組織"
    ],
    "themeSkills": [
      {
        "tag": "地面",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "關都",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "邪惡組織",
        "hp": 7,
        "spe": 7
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
        15,
        61,
        103,
        279,
        315,
        351,
        459
      ],
      "def": [
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spa": [
        15,
        61,
        103,
        279,
        315,
        351,
        459
      ],
      "spd": [
        7,
        27,
        45,
        122,
        138,
        154,
        202
      ],
      "spe": [
        12,
        45,
        75,
        196,
        220,
        244,
        316
      ]
    },
    "moves": [
      {
        "id": 6030,
        "name": "摧毀之地震",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】自己的攻擊未處於提高狀態時自己的特攻提高得越多，威力就越大。首次使出此招式攻擊成功時，會將天氣變成沙暴。降低對手的速度１階段。",
        "group": "buddy",
        "type": "ground",
        "cat": "phys",
        "power": 120,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          }
        ],
        "onFirstHit": [
          {
            "op": "weather",
            "key": "sandstorm",
            "ex": false
          }
        ],
        "requiresRaisedStat": "atk",
        "powerByStatStage": "spa",
        "statStageTable": [1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3],
        "notes": "開放條件「自己的攻擊處於提高狀態時」、封印條件「自己的攻擊未處於提高狀態時」以 requiresRaisedStat: atk 表示。「自己的特攻提高得越多，威力就越大」遊戲資料沒有倍率數字，照 PoMaTools 的公式（使用者 2026-12-20 在 PoMaTools 核對；PasioNavi 沒有這招的數字）：特攻每提高 1 階威力 +5%（+6 階 ×1.3，statStageTable）。"
      },
      {
        "id": 196,
        "name": "冰凍之風",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "ice",
        "cat": "spec",
        "power": 92,
        "acc": 95,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          }
        ]
      },
      {
        "id": 57,
        "name": "衝浪",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 11409,
        "name": "休想反抗……！",
        "desc": "讓我方變成下次必中要害狀態。讓我方變成下次效果絕佳威力提升狀態。讓我方變成下次計量槽消耗０狀態。當天氣為沙暴時，會分別提高我方的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "critNext",
            "who": "allyTarget"
          },
          {
            "op": "seNext",
            "who": "allyTarget"
          },
          {
            "op": "freeNext",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "who": "allyTarget",
            "cat": "phys",
            "n": 1,
            "if": {
              "k": "weather",
              "key": "sandstorm"
            }
          },
          {
            "op": "upNext",
            "who": "allyTarget",
            "cat": "spec",
            "n": 1,
            "if": {
              "k": "weather",
              "key": "sandstorm"
            }
          }
        ],
        "notes": "目標是我方單體：下次必中要害、下次效果絕佳威力提升、下次計量槽消耗０。天氣為沙暴時再提高該拍組下次物理招式與下次特殊招式威力增強各１階段。"
      }
    ],
    "sync": {
      "id": 100600,
      "name": "憶起過往之地面衝擊",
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
        "id": 99013201,
        "name": "坂木的經驗",
        "desc": "當天氣為沙暴時，會提高招式的威力。天氣變成沙暴的瞬間在場上時，會延長沙暴的持續時間。我方全體拍組不會受到沙暴所造成的傷害。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": {
              "k": "weather",
              "key": "sandstorm"
            }
          }
        ],
        "extends": [
          {
            "field": "weather",
            "key": "sandstorm",
            "sec": 50
          }
        ],
        "notCounted": "不會受到沙暴的傷害：不計算我方受到的傷害。",
        "notes": "依官方效果資料 99013201：沙暴時招式威力 +50%（只有寶可夢招式，scope move），沙暴延長 50 秒。"
      },
      {
        "id": 13014505,
        "name": "計量槽消耗增加威力提升５",
        "desc": "使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力。",
        "gaugeCostDown": -1,
        "powerMultiplier": {
          "value": 1.5
        },
        "notes": "「使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力」：多用的計量槽以 gaugeCostDown: −1 表示（只算攻擊招式）。威力依官方效果資料（PassiveSkillExtra 的 moveOverrideParams，150）以 powerMultiplier 表示：招式本身的威力 ×1.5（寶可夢招式和同步招式），石盤的「威力+N」之後才加。"
      },
      {
        "id": 18093306,
        "name": "上場時攻擊特攻提升6",
        "desc": "上場時，會提高自己的攻擊和特攻６階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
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
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1014000100,
        "x": 1,
        "y": 0,
        "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014000101,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014000102,
        "x": 0,
        "y": -1,
        "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014000103,
        "x": -1,
        "y": 0,
        "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1014000104,
        "x": -1,
        "y": 1,
        "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014000105,
        "x": 0,
        "y": 1,
        "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014000106,
        "x": 2,
        "y": -1,
        "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014000107,
        "x": 3,
        "y": -1,
        "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014000108,
        "x": 2,
        "y": 0,
        "z": -2,
        "name": "摧毀之地震：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6030,
        "value": 3
      },
      {
        "cell": 1014000109,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "摧毀之地震：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6030,
        "value": 3
      },
      {
        "cell": 1014000110,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "沙暴時攻擊招式威力↓2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13021202,
          "notes": "沙暴時減輕我方受到攻擊招式的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為沙暴時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1014000111,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "攻擊+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1014000112,
        "x": 3,
        "y": 0,
        "z": -3,
        "name": "摧毀之地震：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6030,
        "value": 3
      },
      {
        "cell": 1014000113,
        "x": 2,
        "y": 2,
        "z": -4,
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
        "cell": 1014000114,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "擊中要害時下次必中要害9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17048209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "crit",
              "do": [
                {
                  "op": "critNext",
                  "who": "self"
                }
              ]
            },
            {
              "on": "afterSync",
              "if": "crit",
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
        "desc": "擊中對手要害時，會讓自己變成下次必中要害狀態。"
      },
      {
        "cell": 1014000115,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1014000116,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014000117,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014000118,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "衝浪：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 57,
        "value": 3
      },
      {
        "cell": 1014000119,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "衝浪：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 57,
        "value": 3
      },
      {
        "cell": 1014000120,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "衝浪：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 57,
        "value": 3
      },
      {
        "cell": 1014000121,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "休想反抗……！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11409,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11409,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11409,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1014000122,
        "x": -2,
        "y": -3,
        "z": 5,
        "name": "衝浪：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 57,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 57,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 2 → 40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1014000123,
        "x": -1,
        "y": -4,
        "z": 5,
        "name": "沙暴時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17040901,
          "notes": "沙暴時每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為沙暴時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1014000124,
        "x": -3,
        "y": -3,
        "z": 6,
        "name": "休想反抗……！：招式後場地招式計量槽加速9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11409,
        "effect": {
          "id": 19023709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11409,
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
        "cell": 1014000125,
        "x": -2,
        "y": -4,
        "z": 6,
        "name": "衝浪：招式後賦予特殊增強(１)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 57,
        "effect": {
          "id": 17048709,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 57,
              "do": [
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
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1014000126,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014000127,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014000128,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014000129,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014000130,
        "x": 2,
        "y": -4,
        "z": 2,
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
        "cell": 1014000131,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "摧毀之地震：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6030,
        "value": 3
      },
      {
        "cell": 1014000132,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "摧毀之地震：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6030,
        "value": 3
      },
      {
        "cell": 1014000133,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "首次拍組招式後下次效果絕佳威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17045101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1014000134,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "沙暴時招式計量槽加速3",
        "energy": 10,
        "orbs": 120,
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
          "notes": "沙暴時計量槽累積 ×[1＋3×25%÷拍組數]（引擎的 gaugeAccel 公式，沿用下雨時計量槽加速的先例）。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1014000135,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "效果絕佳時威力提升５",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13010405,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 5 → +50%（官方效果資料 13010405）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1014000136,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "沙暴時拍組招式提升9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011809,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ],
          "notes": "等級 9 → +90%（官方效果資料 16011809）。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，會提高拍組招式的威力。"
      },
      {
        "cell": 1014000137,
        "x": -2,
        "y": 1,
        "z": 1,
        "name": "冰凍之風：命中率+5",
        "energy": 3,
        "orbs": 36,
        "kind": "accuracy",
        "moveId": 196,
        "value": 5
      },
      {
        "cell": 1014000138,
        "x": -3,
        "y": 2,
        "z": 1,
        "name": "冰凍之風：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 196,
        "value": 3
      },
      {
        "cell": 1014000139,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "冰凍之風：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 196,
        "value": 3
      },
      {
        "cell": 1014000140,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "冰凍之風：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 196,
        "value": 3
      },
      {
        "cell": 1014000141,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "特攻+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1014000142,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "冰凍之風：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 196,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 196,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 2 → 40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1014000143,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "沙暴時全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18021001,
          "statImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
          "immuneIf": { "k": "weather", "key": "sandstorm" }
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，所有的能力都不會降低。"
      },
      {
        "cell": 1014000144,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "冰凍之風：對手中招後特防下降9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 196,
        "effect": {
          "id": 18099209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 196,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1014000145,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "寶可夢出招後下次不消耗計量槽2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17044102,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "等級 2 → 30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有３０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1014000146,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "憶起過往之 地面衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 100600,
        "value": 25
      },
      {
        "cell": 1014000147,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "憶起過往之 地面衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 100600,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12012502",
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速2",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "「天氣、場地或領域變化時」依 anyField（場上有任一天氣、場地或領域）表示，和其他拍組的同一個潛能餅乾相同。"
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
        "key": "ex16030702",
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ2",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "who": "allies",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "等級 2 → 我方全體拍組招式威力 +20%（通用規則：等級 × 10%）。「天氣、場地或領域變化時」依 anyField（場上有任一天氣、場地或領域）表示，和其他拍組的同一個潛能餅乾相同。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 場地型、EX體系 攻擊型（物理）（PoMaTools meta.role 5、exRole 0）。首次推出日期 2023-09-06 取自 PoMaTools 的 _startDate（1693980000000，UTC）。EX 立繪只有圖片，不影響計算。",
      "摧毀之地震是同步招式（buddy）：開放／封印條件以 requiresRaisedStat 表示；首次命中把天氣變成沙暴（onFirstHit）；威力依特攻提升階數增加，倍率遊戲資料沒有給，照 PoMaTools（每階 +5%，最多 ×1.3）。",
      "被動「坂木的經驗」（99013201）沙暴時威力 +50%、延長沙暴 50 秒，依官方效果資料。",
      "「計量槽消耗增加威力提升５」：招式本身的威力 ×1.5（官方效果資料），並多消耗１條計量槽；這會讓衝浪、冰凍之風、摧毀之地震各消耗 4 格。",
      "石盤 13021202、17040901、18021001 不影響輸出或引擎無法表示，未編碼，石盤保留原始說明。",
      "石盤「休想反抗……！：招式後招式次數回復」30%、「冰凍之風／衝浪：招式後招式計量槽增加」40%、「寶可夢出招後下次不消耗計量槽」30%，依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
