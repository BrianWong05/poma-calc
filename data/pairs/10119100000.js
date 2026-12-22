/* 美極套裝格拉吉歐＆瑪機雅娜 — 來源：brybry 遊戲資料表（trainerId 10119100000，2026-12-13 取得，首次推出 2024-02-19）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10119100000",
    "releaseDate": "2024-02-19",
    "name": "美極套裝格拉吉歐＆瑪機雅娜",
    "short": "美極套裝格拉吉歐",
    "mon": "瑪機雅娜",
    "type": "fairy",
    "weak": "fire",
    "role": "strikeS",
    "rarity": 5,
    "category": "master",
    "exRole": "sprint",
    "tags": [
      "妖精",
      "阿羅拉",
      "勁敵",
      "美極套裝",
      "邪惡組織"
    ],
    "themeSkills": [
      {
        "tag": "妖精",
        "type": "fairy",
        "atk": 30
      },
      {
        "tag": "阿羅拉",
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
        "tag": "邪惡組織",
        "atk": 8
      }
    ],
    "stats": {
      "hp": [
        92,
        167,
        239,
        525,
        585,
        645,
        825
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
        12,
        32,
        50,
        127,
        143,
        159,
        207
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
        12,
        32,
        50,
        127,
        143,
        159,
        207
      ],
      "spe": [
        11,
        60,
        105,
        292,
        332,
        372,
        492
      ]
    },
    "moves": [
      {
        "id": 658,
        "name": "花朵加農炮",
        "desc": "降低自己的特攻２階段。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 200,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "「降低自己的特攻２階段」會被被動「不要多事」（所有的能力都不會降低）擋下，因此不列入效果。"
      },
      {
        "id": 19052,
        "name": "速度強化＋",
        "desc": "提高自己的速度３階段。",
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
            "stat": "spe",
            "n": 3
          }
        ]
      },
      {
        "id": 6045,
        "name": "突圍花朵加農炮",
        "desc": "【開放條件】自己的寶可夢使出１次招式時【封印條件】使出此招式時攻擊必定會命中。目標對手的特攻降低得越多，威力就越大。即使對象為複數，招式的威力也不會降低。目標對手的特攻降低得越多，自己的下次特殊招式威力增強就提高得越多。最多可提高３階段。",
        "group": "buddy",
        "type": "fairy",
        "cat": "spec",
        "power": 220,
        "acc": 0,
        "gauge": 4,
        "uses": 1,
        "target": "oppAll",
        "noSpread": true,
        "lockedUntilOwnMove": "move",
        "requiresLabel": "自己的寶可夢使出１次招式時",
        "powerByTargetDrops": [
          "spa"
        ],
        "onHit": [
          {
            "op": "upNext",
            "who": "self",
            "cat": "spec",
            "byTargetDrop": { "stat": "spa", "amounts": [1, 1, 1, 2, 2, 3, 3] }
          }
        ],
        "notes": "開放條件「自己的寶可夢使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove: 'move' 表示（訓練家招式和道具不算）；攻擊必定會命中（引擎本來就當作命中）。「目標對手的特攻降低得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops（只算特攻降低的階數）計算。「目標對手的特攻降低得越多，自己的下次特殊招式威力增強就提高得越多（最多３階段）」依 Pasionavi（https://pasionavi.com/damage/）ペルセフルールカノン 的階數表，暫按選定目標計一次，未降也給１階，待實測。"
      },
      {
        "id": 11191,
        "name": "靈魂激昂……！",
        "desc": "提高自己的特攻６階段。提高自己的擊中要害率３階段。讓自己變成下次計量槽消耗０狀態。提高自己的下次特殊招式威力增強１階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 4,
        "uses": 1,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "freeNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 102000,
      "name": "以溫柔相互扶持的靈魂之花朵加農炮",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fairy",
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
        "id": 28010701,
        "name": "阿羅拉的信念",
        "desc": "提高我方全體拍組的特殊招式威力２０％。減輕我方全體拍組受到特殊招式攻擊時的傷害２５％。當我方隊伍中擁有阿羅拉標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "阿羅拉",
            "cap": 0.5,
            "cat": "spec"
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 99015701,
        "name": "不要多事",
        "desc": "所有的能力都不會降低。當使出「花朵加農炮」攻擊成功時，會降低對手的特攻２階段。被對手降低能力時，會反彈該能力下降的效果。",
        "statImmune": [
          "atk",
          "def",
          "spa",
          "spd",
          "spe",
          "acc",
          "eva",
          "crit"
        ],
        "reflectStatDrop": true,
        "triggers": [
          {
            "on": "afterAttackHit",
            "moveId": 658,
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -2
              }
            ]
          }
        ],
        "notes": "「被對手降低能力時，會反彈該能力下降的效果」以 reflectStatDrop 表示：對手的招式或被動降低能力時，改由出招的對手降低同樣的階段（PoMaTools、PasioNavi 線上拍組資料 mode reflect、target_scope inflicting_enemy 一致，2026-12-20 核對）；比 statImmune 和能力下降防禦狀態先處理，兩站都沒寫，是推測。"
      },
      {
        "id": 17013501,
        "name": "異常狀態妨害無效",
        "desc": "不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。",
        "immune": [
          "burn",
          "confusion",
          "flinch",
          "freeze",
          "paralysis",
          "poison",
          "sleep",
          "toxic",
          "trap"
        ]
      },
      {
        "id": 18050901,
        "name": "拍組招式瞄準要害１",
        "desc": "使出拍組招式攻擊時，容易擊中要害。",
        "critStage": [
          {
            "scope": "sync",
            "n": 1
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011910000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011910001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011910002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011910003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011910004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011910005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011910006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011910007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011910008,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011910009,
        "x": 1, "y": 2, "z": -3,
        "energy": 3,
        "orbs": 36,
        "name": "花朵加農炮：威力+2",
        "kind": "power",
        "moveId": 658,
        "value": 2
      },
      {
        "cell": 1011910010,
        "x": 2, "y": 2, "z": -4,
        "energy": 5,
        "orbs": 60,
        "name": "沙暴無效",
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "沙暴傷害無效不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1011910011,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "花朵加農炮：威力+2",
        "kind": "power",
        "moveId": 658,
        "value": 2
      },
      {
        "cell": 1011910012,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "花朵加農炮：威力+2",
        "kind": "power",
        "moveId": 658,
        "value": 2
      },
      {
        "cell": 1011910013,
        "x": 2, "y": 3, "z": -5,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "花朵加農炮：命中率+10",
        "kind": "accuracy",
        "moveId": 658,
        "value": 10
      },
      {
        "cell": 1011910014,
        "x": 3, "y": 3, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "效果絕佳時威力提升２",
        "kind": "passive",
        "effect": {
          "id": 13010402,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1011910015,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時特攻下降Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 18048102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spa",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的特攻２階段。"
      },
      {
        "cell": 1011910016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手中拍組招式後特攻下降４",
        "kind": "passive",
        "effect": {
          "id": 18113704,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -4
                }
              ]
            }
          ],
          "notes": "「以對手為對象的拍組招式成功時」依既有編碼用 afterSync；拍組招式的目標是單一對手，每次拍組招式後降低特攻４階段。"
        },
        "encoded": true,
        "desc": "當以對手為對象的拍組招式成功時，會降低對手的特攻４階段。"
      },
      {
        "cell": 1011910017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011910018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011910019,
        "x": -3, "y": -1, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011910020,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011910021,
        "x": -2, "y": -2, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "突圍花朵加農炮：威力+3",
        "kind": "power",
        "moveId": 6045,
        "value": 3
      },
      {
        "cell": 1011910022,
        "x": -3, "y": -2, "z": 5,
        "energy": 3,
        "orbs": 36,
        "name": "突圍花朵加農炮：威力+3",
        "kind": "power",
        "moveId": 6045,
        "value": 3
      },
      {
        "cell": 1011910023,
        "x": -1, "y": -3, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "突圍花朵加農炮：威力+3",
        "kind": "power",
        "moveId": 6045,
        "value": 3
      },
      {
        "cell": 1011910024,
        "x": -2, "y": -3, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "首次拍組招式後下次效果絕佳威力提升",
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
        "cell": 1011910025,
        "x": -3, "y": -3, "z": 6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "拍組招式後附帶回復",
        "kind": "passive",
        "effect": {
          "id": 17045501,
          "notes": "附帶回復的持續 HP 效果不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1011910026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依特攻升幅拍組招式↑",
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
        "cell": 1011910027,
        "x": -2, "y": -4, "z": 6,
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "name": "首次拍組招式後同步招式回復１",
        "kind": "passive",
        "effect": {
          "id": 13061101,
          "restoreFirstBuddy": true
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。"
      },
      {
        "cell": 1011910028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011910029,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011910030,
        "x": 2, "y": -2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "突圍花朵加農炮：威力+3",
        "kind": "power",
        "moveId": 6045,
        "value": 3
      },
      {
        "cell": 1011910031,
        "x": 1, "y": -2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "突圍花朵加農炮：威力+3",
        "kind": "power",
        "moveId": 6045,
        "value": 3
      },
      {
        "cell": 1011910032,
        "x": 3, "y": -3, "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "速度提升時拍組招式威力提升３",
        "kind": "passive",
        "effect": {
          "id": 16015803,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "spe"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；條件是自己的速度處於提高狀態。"
        },
        "encoded": true,
        "desc": "當自己的速度提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1011910033,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "速度強化＋：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19052,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19052,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19052,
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
        "cell": 1011910034,
        "x": 1, "y": -3, "z": 2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "靈魂激昂……！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11191,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11191,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11191,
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
        "cell": 1011910035,
        "x": 3, "y": -4, "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "速度強化＋：招式後下次不消耗計量槽９",
        "kind": "passive",
        "moveId": 19052,
        "effect": {
          "id": 17046509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19052,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "這個招式不是一般的寶可夢招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1011910036,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "靈魂激昂……！：招式後計數加速９",
        "kind": "passive",
        "moveId": 11191,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11191,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1011910037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011910038,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011910039,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011910040,
        "x": -1, "y": 2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "花朵加農炮：威力+2",
        "kind": "power",
        "moveId": 658,
        "value": 2
      },
      {
        "cell": 1011910041,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "花朵加農炮：威力+2",
        "kind": "power",
        "moveId": 658,
        "value": 2
      },
      {
        "cell": 1011910042,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "花朵加農炮：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 658,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 658,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011910043,
        "x": -1, "y": 3, "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "打倒對手時賦予特殊增強(２)９",
        "kind": "passive",
        "effect": {
          "id": 17068209,
          "triggers": [
            {
              "on": "afterKO",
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
          "notes": "「使出招式打倒對手時」以 afterKO 觸發（這次行動打倒至少一個對手）；拍組招式、拍組極巨化招式打倒的不算：遊戲資料的條件是招式（u4=67 u8=2；拍組招式是 u8=3，拍組極巨化招式是 u8=4）。"
        },
        "encoded": true,
        "desc": "使出招式打倒對手時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1011910044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "訓練家招式後賦予特殊增強(１)９",
        "kind": "passive",
        "effect": {
          "id": 17068709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11191,
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "「訓練家使出招式時」只有訓練家招式「靈魂激昂……！」；道具招式在引擎裡也觸發 afterTrainer，所以用 moveId 限定。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1011910045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特攻降幅威力↑",
        "kind": "passive",
        "effect": {
          "id": 13011901,
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13011901）：對手特攻每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1011910046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "以溫柔相互扶持的靈魂之花朵加農炮：威力+25",
        "kind": "power",
        "moveId": 102000,
        "value": 25
      },
      {
        "cell": 1011910047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "以溫柔相互扶持的靈魂之花朵加農炮：威力+25",
        "kind": "power",
        "moveId": 102000,
        "value": 25
      },
      {
        "cell": 1800101926,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "花朵加農炮：攻擊時特攻４↓９",
        "kind": "passive",
        "moveId": 658,
        "effect": {
          "id": 18121809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 658,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻４階段。"
      },
      {
        "cell": 1800101927,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "首次上場時＆首次拍組招式後賦予特殊增強２",
        "kind": "passive",
        "effect": {
          "id": 17084102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            },
            {
              "on": "afterSync",
              "first": true,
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
          "notes": "PassiveSkillChild：17071902 首次上場時特殊增強２、17078702 首次拍組招式後特殊增強２。"
        },
        "encoded": true,
        "desc": "首次上場時，會提高自己的下次特殊招式威力增強２階段。首次使出拍組招式時，會提高自己的下次特殊招式威力增強２階段。"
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
        "key": "ex16015504",
        "id": 16015504,
        "name": "對手特攻下降時拍組招式威力提升４",
        "desc": "當對手的特攻降低時，會提高自己的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "targetStatDown",
              "stat": "spa"
            }
          }
        ],
        "notes": "等級 4 → +40%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；條件是目標對手的特攻階段小於 0。"
      },
      {
        "key": "ex99056201",
        "id": 99056201,
        "name": "鍛鍊不懈的魂心",
        "desc": "自己的氣魄提高得越多，招式的威力就提高得越多。（威力最多可提升５０％。）擊中對手要害時，會提高當下該攻擊的威力。使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。",
        "power": [
          {
            "scope": "move",
            "perSyncBuff": 0.1,
            "cap": 0.5
          },
          {
            "scope": "all",
            "value": 0.2,
            "cond": "crit"
          }
        ],
        "triggers": [
          {
            "on": "afterSync",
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
        "notes": "PassiveSkillChild：13086001 氣魄越多招式威力越高（最多 +50%，每個氣魄 +10%，依既有編碼）、13010602 擊中要害時威力提升２、17072009 拍組招式後賦予特殊增強(２)。"
      }
    ],
    "notes": [
      "Trainer 表 role 1、PoMaTools exRole 4：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeS、exRole sprint。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，ScoutPickup 把這組列為 MasterFair 搜尋的精選（美極套裝），故為大師。",
      "被動「不要多事」的「被對手降低能力時反彈」和「所有的能力都不會降低」：後者以 statImmune 擋下對手造成的降低，也因此花朵加農炮「降低自己的特攻２階段」不列入效果；前者以 reflectStatDrop 把對手造成的降低反彈給出招的對手（對手出招時才會發生）。",
      "突圍花朵加農炮的「目標對手的特攻降低得越多，威力就越大」依引擎的 powerByTargetDrops 計算；「…自己的下次特殊招式威力增強就提高得越多（最多３階段）」依 Pasionavi 階數表計算。",
      "石盤「沙暴無效」「拍組招式後附帶回復」只影響我方 HP，引擎沒有對應，未編碼。",
      "「依特攻升幅拍組招式↑」依官方效果資料 16014401 逐階計算；「依對手特攻降幅威力↑」依官方效果資料 13011901，招式每階 +5%、最多 +30%；「速度提升時拍組招式威力提升３」的倍率沿用引擎和其他拍組的既有編碼（等級 × 10%），遊戲資料沒有直接寫數字。",
      "「招式後招式次數回復」「招式後下次不消耗計量槽」「招式後計數加速」掛在道具招式或訓練家招式上，依規則用 afterTrainer 加 moveId；30% 與 40% 機率依「有機率的追加效果」設定。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用潛能餅乾（itemId 540000000471，PotentialLot 707004 三選一）；「對手特攻下降時拍組招式威力提升４」為美極套裝格拉吉歐專用潛能餅乾（itemId 540000000695）；「鍛鍊不懈的魂心」為道館對戰專用潛能餅乾（itemId 543000000029）。",
      "沒有極巨化、超級進化或超覺醒資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
