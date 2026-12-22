/* 米依（2025春季）＆謝米 — 來源：brybry 遊戲資料表（trainerId 10097400000，2026-12-14 取得，首次推出 2025-01-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10097400000",
    "releaseDate": "2025-01-31",
    "name": "米依（2025春季）＆謝米",
    "short": "米依（2025春季）",
    "mon": "謝米",
    "type": "grass",
    "weak": "fire",
    "role": "sprint",
    "exRole": "support",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "草",
      "神奧",
      "季節服裝",
      "披風",
      "組隊對戰"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "type": "grass",
        "atk": 24,
        "spe": 24
      },
      {
        "tag": "神奧",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "季節服裝",
        "atk": 5,
        "spe": 8
      },
      {
        "tag": "披風",
        "atk": 5,
        "spe": 8
      },
      {
        "tag": "組隊對戰",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        110,
        185,
        257,
        543,
        603,
        663,
        843
      ],
      "atk": [
        15,
        58,
        97,
        262,
        298,
        334,
        442
      ],
      "def": [
        15,
        37,
        58,
        135,
        151,
        167,
        215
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
        15,
        37,
        58,
        135,
        151,
        167,
        215
      ],
      "spe": [
        15,
        61,
        103,
        279,
        315,
        351,
        459
      ]
    },
    "moves": [
      {
        "id": 465,
        "name": "種子閃光",
        "desc": "有４０％的機率會降低對手的特防２階段。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 185,
        "acc": 85,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 0.4
          }
        ]
      },
      {
        "id": 8210,
        "name": "神奧的分析",
        "desc": "提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成神奧鬥陣（特殊）。神奧鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有神奧標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "allies"
          },
          {
            "op": "circle",
            "key": "sinnoh_spec",
            "name": "神奧鬥陣（特殊）",
            "cat": "spec",
            "tag": "神奧"
          }
        ],
        "notes": "神奧鬥陣（特殊）的效果（特殊招式和特殊拍組招式威力 +10%，神奧每多 1 對 +10%，最多 +40%；減傷）由引擎的 circle 處理，減傷未模擬。"
      },
      {
        "id": 6106,
        "name": "祝福之種子閃光",
        "desc": "【開放條件】封印狀態下自己的隊伍發動拍組招式所需的行動數減少３次時【封印條件】使出此招式時除了特定情況之外，只要攻擊命中就必定會擊中要害。降低對手的特防２階段。即使對象為複數，招式的威力也不會降低。提高我方全體拍組的下次特殊招式威力增強１階段。",
        "group": "buddy",
        "type": "grass",
        "cat": "spec",
        "power": 250,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "requires": {
          "k": "syncCuts",
          "n": 3
        },
        "requiresLabel": "封印狀態下自己的隊伍發動拍組招式所需的行動數減少３次時",
        "alwaysCrit": true,
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "allies"
          }
        ],
        "notes": "開放條件「封印狀態下自己的隊伍發動拍組招式所需的行動數減少３次時」、封印條件「使出此招式時」以 syncCuts 表示。「除了特定情況之外，只要攻擊命中就必定會擊中要害」編成 alwaysCrit；攻擊必定會命中（accuracy 100，引擎本來就假設命中）。"
      },
      {
        "id": 10974,
        "name": "謝謝……！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高我方全體拍組的速度４階段。提高自己的閃避率２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyAll",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 115100,
      "name": "謝意與勇氣開花結果之草之光線",
      "desc": "自己的特攻提高得越多，威力就越大。",
      "group": "sync",
      "type": "grass",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spa",
      "notes": "「自己的特攻提高得越多，威力就越大」：遊戲資料沒有倍率數字，沿用引擎對 powerByStatStage 的既有倍率（每階 +16.7%，最多 +100%）。"
    },
    "max": null,
    "passives": [
      {
        "id": 99022001,
        "name": "能確切感受的溫柔之心",
        "desc": "當自己首次將我方場地變成神奧鬥陣（特殊）時，會讓發動拍組招式所需的行動數減少３次。當自己首次將我方場地變成神奧鬥陣（特殊）時，會提高自己的特攻４階段。",
        "triggers": [
          {
            "on": "selfSetCircle",
            "firstForTrigger": true,
            "if": {
              "k": "setField",
              "key": "sinnoh_spec"
            },
            "do": [
              {
                "op": "syncCd",
                "n": -3
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 4
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：15014003 首次將我方場地變成神奧鬥陣（特殊）時拍組倒數 −3、18119404 同時提高自己的特攻 4 階。「首次」以 firstForTrigger 表示，只算自己設定的那一次（「神奧的分析」）。"
      },
      {
        "id": 99022101,
        "name": "開花結果的才能",
        "desc": "招式成功時，會提高自己的命中率和擊中要害率１階段。招式成功時，會幫自己增加２條招式計量槽。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "acc",
                "n": 1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 1
              },
              {
                "op": "gauge",
                "n": 2
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：18106401 招式成功時命中率 +1、18094401 擊中要害率 +1、18117209 招式成功時計量槽 +2。「招式成功時」包含寶可夢招式、道具類招式和訓練家招式（afterMoveOrTrainer）。"
      },
      {
        "id": 22010302,
        "name": "下降機率提升２",
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。",
        "statDropChanceMultiplier": 3,
        "notes": "下降機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：種子閃光的特防−2 40% → 100%。依「有機率的追加效果」設定。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1009740000,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009740001,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009740002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009740003,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009740004,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009740005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009740006,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009740007,
        "x": 3, "y": -1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009740008,
        "x": 2, "y": 0, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "種子閃光：威力+2",
        "kind": "power",
        "moveId": 465,
        "value": 2
      },
      {
        "cell": 1009740009,
        "x": 1, "y": 1, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "種子閃光：威力+2",
        "kind": "power",
        "moveId": 465,
        "value": 2
      },
      {
        "cell": 1009740010,
        "x": 3, "y": 0, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "種子閃光：威力+2",
        "kind": "power",
        "moveId": 465,
        "value": 2
      },
      {
        "cell": 1009740011,
        "x": 2, "y": 1, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "種子閃光：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 465,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 465,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009740012,
        "x": 1, "y": 2, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "鬥陣時異常無效",
        "kind": "passive",
        "effect": {
          "id": 17014001,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": "anyCircle"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，不會陷入異常狀態。"
      },
      {
        "cell": 1009740013,
        "x": 3, "y": 1, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "種子閃光：攻擊時命中率下降９",
        "kind": "passive",
        "moveId": 465,
        "effect": {
          "id": 18049109,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 465,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動；降低對手命中率 1 階。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。"
      },
      {
        "cell": 1009740014,
        "x": 2, "y": 2, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "種子閃光：依對手特防降幅威力↑",
        "kind": "passive",
        "moveId": 465,
        "effect": {
          "id": 13013901,
          "power": [
            {
              "scope": "move",
              "moveId": 465,
              "stat": "spd",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013901）：對手特防每降低 1 階，種子閃光威力 +5%，最多 +30%；只對這個招式生效。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1009740015,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009740016,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009740017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009740018,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "種子閃光：威力+2",
        "kind": "power",
        "moveId": 465,
        "value": 2
      },
      {
        "cell": 1009740019,
        "x": -3, "y": 0, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "種子閃光：威力+2",
        "kind": "power",
        "moveId": 465,
        "value": 2
      },
      {
        "cell": 1009740020,
        "x": -2, "y": -1, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "謝謝……！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10974,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10974,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10974,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009740021,
        "x": -1, "y": -2, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "謝謝……！：招式後下次效果絕佳威力↑Ｇ９",
        "kind": "passive",
        "moveId": 10974,
        "effect": {
          "id": 17080409,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10974,
              "do": [
                {
                  "op": "seNext",
                  "who": "allies"
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動，我方全體拍組。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方全體拍組變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1009740022,
        "x": -3, "y": -1, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後賦予特殊增強Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 17069101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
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
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1009740023,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特防降幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16011601,
          "power": [
            {
              "scope": "sync",
              "stat": "spd",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16011601），對手特防 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1009740024,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009740025,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009740026,
        "x": 3, "y": -4, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009740027,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009740028,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "祝福之種子閃光：威力+4",
        "kind": "power",
        "moveId": 6106,
        "value": 4
      },
      {
        "cell": 1009740029,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "祝福之種子閃光：威力+4",
        "kind": "power",
        "moveId": 6106,
        "value": 4
      },
      {
        "cell": 1009740030,
        "x": 1, "y": -4, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "祝福之種子閃光：威力+4",
        "kind": "power",
        "moveId": 6106,
        "value": 4
      },
      {
        "cell": 1009740031,
        "x": 2, "y": -5, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "上場時擊中要害率提升１",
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
        "cell": 1009740032,
        "x": 3, "y": -6, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1009740033,
        "x": 1, "y": -5, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時特攻提升２",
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
        "cell": 1009740034,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依特攻升幅威力提升",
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
        "cell": 1009740035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009740036,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009740037,
        "x": -3, "y": 4, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009740038,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009740039,
        "x": -2, "y": 4, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009740040,
        "x": -3, "y": 5, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "祝福之種子閃光：威力+4",
        "kind": "power",
        "moveId": 6106,
        "value": 4
      },
      {
        "cell": 1009740041,
        "x": -1, "y": 4, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "祝福之種子閃光：威力+4",
        "kind": "power",
        "moveId": 6106,
        "value": 4
      },
      {
        "cell": 1009740042,
        "x": -2, "y": 5, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "鬥陣時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12012402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ],
          "notes": "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1009740043,
        "x": -3, "y": 6, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "鬥陣時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 11014401,
          "notes": "鬥陣時每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1009740044,
        "x": -1, "y": 5, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "神奧鬥陣（特殊）時拍組招式↑Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 16019702,
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": {
                "k": "circle",
                "key": "sinnoh_spec"
              },
              "who": "allies"
            }
          ],
          "notes": "階級 2 × 10% = +20%（引擎通用規則，遊戲資料沒有給百分比），對我方全體拍組的拍組招式生效；條件是我方場地為神奧鬥陣（特殊）。"
        },
        "encoded": true,
        "desc": "當我方場地為神奧鬥陣（特殊）時，會提高我方全體拍組的拍組招式的威力。"
      },
      {
        "cell": 1009740045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "神奧鬥陣（特殊）時間延長３",
        "kind": "passive",
        "effect": {
          "id": 19055303,
          "extends": [
            {
              "field": "circle",
              "key": "sinnoh_spec",
              "sec": 30
            }
          ],
          "notes": "延長３ = 30 秒（階級 × 10 秒）。"
        },
        "encoded": true,
        "desc": "我方場地變成神奧鬥陣（特殊）的瞬間在場上時，會延長神奧鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1009740046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "謝意與勇氣開花結果之草之光線：威力+25",
        "kind": "power",
        "moveId": 115100,
        "value": 25
      },
      {
        "cell": 1009740047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "謝意與勇氣開花結果之草之光線：威力+25",
        "kind": "power",
        "moveId": 115100,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex17041201",
        "id": 17041201,
        "name": "上場時下次必中要害",
        "desc": "上場時，會讓自己變成下次必中要害狀態。",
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
        ],
        "notes": "米依（２０２５春季）專用潛能餅乾（itemId 540000000099，PotentialLot 60115）。"
      },
      {
        "key": "ex12020109",
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "專用潛能餅乾（itemId 540000000539，PotentialLot 707007 三選一之一）。階級 9 = 必定發動，計量槽 +1；「招式成功時」也包含道具類招式和訓練家招式。"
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
        "notes": "專用潛能餅乾（itemId 540000000539，PotentialLot 707007 三選一之一）。擊中要害時威力提升３ = 階級 3 × 10%。"
      },
      {
        "key": "ex15014501",
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
        "notes": "專用潛能餅乾（itemId 540000000539，PotentialLot 707007 三選一之一）。PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 衝刺型（Trainer.role 4，引擎 sprint）。這個拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 輔助型取自 PoMaTools（meta.exRole 2，v2.70 才開放）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2025-01-31 取自 PoMaTools 的 _startDate（1738303200000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null，也沒有 megaScale／teraScale。",
      "「神奧的分析」（Move 表 u3 = 2、使用次數 2、消耗計量槽 2）是道具類招式（group item）：提高我方全體下次特殊招式威力增強 1 階，並讓我方場地變成神奧鬥陣（特殊）（key sinnoh_spec，隊伍裡神奧標籤的拍組越多等級越高，最多 4 對）。「謝謝……！」是訓練家招式（不耗計量槽，使用次數 1 次），石盤上綁在它身上的被動（招式後招式次數回復２、招式後下次效果絕佳威力↑Ｇ９）依規則用 afterTrainer 加 moveId。",
      "「祝福之種子閃光」是同步招式（buddy）：開放條件「封印狀態下自己的隊伍發動拍組招式所需的行動數減少３次時」、封印條件「使出此招式時」以 syncCuts 表示。「只要攻擊命中就必定會擊中要害」編成 alwaysCrit，「即使對象為複數，招式的威力也不會降低」編成 noSpread。",
      "被動「能確切感受的溫柔之心」的「首次將我方場地變成神奧鬥陣（特殊）時」以 selfSetCircle 加 firstForTrigger 與 setField 條件表示（拍組倒數 −3、特攻 +4 階）；神奧鬥陣（特殊）時間延長３ = 30 秒。",
      "沒有模擬的效果：鬥陣時 HP 回復（只影響我方 HP）、神奧鬥陣的減傷。被動「下降機率提升２」（22010302）依「等級＋1」約定編成 ×３（種子閃光降低特防 40% → 100%），是推測。",
      "「種子閃光」降特防（40%）、石盤「招式後招式計量槽增加２」（30%）、「招式後招式次數回復２」（30%）都是有機率的效果，依「有機率的追加效果」設定表示（預設當作沒發生）。",
      "「種子閃光：依對手特防降幅威力↑」「依特攻升幅威力提升」依官方效果資料 13013901、13014901，招式每階 +5%、最多 +30%；拍組招式「自己的特攻提高得越多，威力就越大」每階 16.7%、最多 100%（powerByStatStage），沿用其他拍組檔的寫法，遊戲表沒有直接給倍率；「神奧鬥陣（特殊）時拍組招式↑Ｇ２」用階級 × 10% = +20%；鬥陣時招式計量槽加速２的加速值 2 沿用「等級 = 加速值」。「依對手特防降幅拍組招式↑」依官方效果資料 16011601 逐階計算。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。這組拍組的 AbilityPanel 沒有延伸石盤。",
      "專屬幸運技能：米依（２０２５春季）專用潛能餅乾（PotentialItem 540000000099，PotentialLot 60115）上場時下次必中要害；專用潛能餅乾（PotentialItem 540000000539，PotentialLot 707007 三選一）招式後招式計量槽增加９、擊中要害時威力提升３、首次上場時＆首次拍組招式後計數加速１。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
