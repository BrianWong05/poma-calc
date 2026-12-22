/* 美蓉＆雪絨蛾 — 來源：brybry 遊戲資料表（trainerId 10255000001，2026-12-14 取得，首次推出 2025-06-25）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10255000001",
    "releaseDate": "2025-06-25",
    "name": "美蓉＆雪絨蛾",
    "short": "美蓉",
    "mon": "雪絨蛾",
    "type": "ice",
    "weak": "flying",
    "role": "support",
    "exRole": "sprint",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "冰",
      "伽勒爾",
      "道館館主",
      "老手",
      "大姐姐"
    ],
    "themeSkills": [
      {
        "tag": "冰",
        "hp": 60
      },
      {
        "tag": "伽勒爾",
        "hp": 13
      },
      {
        "tag": "道館館主",
        "hp": 13
      },
      {
        "tag": "老手",
        "hp": 15
      },
      {
        "tag": "大姐姐",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        95,
        171,
        243,
        529,
        589,
        649,
        829
      ],
      "atk": [
        6,
        24,
        42,
        108,
        120,
        132,
        168
      ],
      "def": [
        10,
        49,
        85,
        228,
        260,
        292,
        388
      ],
      "spa": [
        10,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "spe": [
        11,
        51,
        90,
        244,
        276,
        308,
        404
      ]
    },
    "moves": [
      {
        "id": 181,
        "name": "細雪",
        "desc": "有１０％的機率會讓對手陷入冰凍狀態。",
        "group": "move",
        "type": "ice",
        "cat": "spec",
        "power": 16,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze",
            "chance": 0.1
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
        ],
        "notes": "傷藥是寶可夢的道具類招式（Move.user 為寶可夢、u3=2），綁在它身上的石盤效果用 afterTrainer 觸發。回復量用 healMaxHp 表示。"
      },
      {
        "id": 6137,
        "name": "銀白白霧",
        "desc": "【開放條件】我方場地變成減輕特殊傷害狀態時【封印條件】我方場地的減輕特殊傷害狀態被解除時招式必定會命中。讓對手全體拍組提高的能力回到初始狀態。讓對手場地變成能力無法提升狀態。讓我方場地變成能力下降防禦狀態。讓我方全體拍組降低的能力回到初始狀態。讓我方全體拍組變成下次效果絕佳威力提升狀態。讓我方全體拍組變成下次計量槽消耗０狀態。",
        "group": "buddy",
        "type": "ice",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "onUse": [
          {
            "op": "resetRaises",
            "who": "opps"
          },
          {
            "op": "noRaiseField"
          },
          {
            "op": "statGuardField"
          },
          {
            "op": "clearDrops",
            "who": "allies"
          },
          {
            "op": "seNext",
            "who": "allies"
          },
          {
            "op": "freeNext",
            "who": "allies"
          }
        ],
        "notes": "【開放條件】我方場地變成減輕特殊傷害狀態時【封印條件】我方場地的減輕特殊傷害狀態被解除時：用 requires 表示，使出的當下檢查我方場地。必定命中（引擎本來就當作命中）。",
        "requires": "specDR",
        "requiresLabel": "我方場地變成減輕特殊傷害狀態時"
      },
      {
        "id": 12559,
        "name": "我要把溫度降低囉！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的防禦和特防４階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 4
          }
        ]
      }
    ],
    "sync": {
      "id": 120500,
      "name": "冷冽不留情的對戰風格之冰之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ice",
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
        "id": 18116209,
        "name": "攻擊時攻擊特攻下降9",
        "desc": "使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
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
                "stat": "spa",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 19057305,
        "name": "首次上場時減輕場地特殊傷害＆減輕特殊傷害時間延長5",
        "desc": "首次上場時，會讓我方場地變成減輕特殊傷害狀態。我方場地變成減輕特殊傷害狀態的瞬間在場上時，會延長減輕特殊傷害狀態的持續時間。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "reductionField",
                "cat": "spec"
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "specDR",
            "sec": 50
          }
        ]
      },
      {
        "id": 17013501,
        "name": "異常狀態妨害無效",
        "desc": "不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。",
        "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze", "flinch", "confusion", "trap"]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800102352,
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
        "cell": 1800102353,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800102354,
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
        "cell": 1800102355,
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
        "cell": 1800102356,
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
        "cell": 1800102357,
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
        "cell": 1800102358,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102359,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102360,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102361,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "細雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1800102362,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "細雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1800102363,
        "x": 1,
        "y": 3,
        "z": -4,
        "name": "細雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1800102364,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "細雪：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 181,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 181,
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
        "cell": 1800102365,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "細雪：攻擊時速度下降9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 181,
        "effect": {
          "id": 18049709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 181,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1800102366,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "細雪：攻擊時攻擊特攻提升Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 181,
        "effect": {
          "id": 18110609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 181,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的攻擊和特攻１階段。"
      },
      {
        "cell": 1800102367,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "細雪：異常機率提升２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 181,
        "effect": {
          "id": 22010102,
          "moveId": 181,
          "statusChanceMultiplier": 3,
          "statusFamily": "abnormal",
          "notes": "異常機率提升２：依官方效果資料 22010102，成功率變成 3 倍（細雪的凍結 10% 變 30%）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1800102368,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "細雪：攻擊時特防下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 181,
        "effect": {
          "id": 18046409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 181,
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
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1800102369,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800102370,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "細雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1800102371,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800102372,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "細雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1800102373,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "我要把溫度降低囉！：招式後特防提升2",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12559,
        "effect": {
          "id": 18045402,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12559,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特防２階段。"
      },
      {
        "cell": 1800102374,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102375,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "我要把溫度降低囉！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12559,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12559,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12559,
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
        "cell": 1800102376,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "我方為場地效果對象時攻擊招式↓Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13023802,
          "notes": "僅影響我方場地的效果發揮時，減輕我方受到招式攻擊的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "當僅影響我方場地的效果發揮時，會減輕我方受到招式攻擊時的傷害。"
      },
      {
        "cell": 1800102377,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "首次拍組招式後下次不消耗計量槽Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17047201,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "freeNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1800102378,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102379,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102380,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800102381,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ]
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1800102382,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102383,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800102384,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800102385,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "傷藥：ＨＰ回復招式回復量增加1",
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
        "cell": 1800102386,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "傷藥：ＨＰ回復招式回復量增加1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1800102387,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "傷藥：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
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
        "cell": 1800102388,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "傷藥：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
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
        "cell": 1800102389,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102390,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102391,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "冰雹無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010501,
          "notes": "不會受到冰雹所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到冰雹所造成的傷害。"
      },
      {
        "cell": 1800102392,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800102393,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "被攻擊時招式計量槽增加4",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12020404,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800102394,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1800102395,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "銀白白霧：招式後招式計量槽增加9",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6137,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6137,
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
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800102396,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "首次危機時ＨＰ回復4",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11010104,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 40
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1800102397,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "拍組招式後減輕場地特殊傷害",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19057601,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "reductionField",
                  "cat": "spec"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會讓我方場地變成減輕特殊傷害狀態。"
      },
      {
        "cell": 1800102398,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "冷冽不留情的對戰風格之 冰之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 120500,
        "value": 25
      },
      {
        "cell": 1800102399,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "冷冽不留情的對戰風格之 冰之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 120500,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex19022101",
        "id": 19022101,
        "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
        "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "gaugeAccelField"
              }
            ]
          }
        ],
        "notes": "拍組專用潛能餅乾（itemId 540000000128，PotentialLot 60144）。寶可夢的變化招式只有銀白白霧（同步招式）；傷藥是道具類招式，只觸發 afterTrainer，不算。"
      },
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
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
        "notes": "塔專用潛能餅乾（itemId 540000000563，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "key": "ex17087201",
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000563，PotentialLot 707005 三選一之一）。"
      },
      {
        "key": "ex17087303",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000563，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 輔助型、EX體系 速戰型（PoMaTools meta.role 2、exRole 4）。首次推出日期 2025-06-25 取自 PoMaTools 的 _startDate（1750831200000，UTC）。EX 立繪只有圖片，不影響計算。",
      "銀白白霧（同步招式）的開放／封印條件看我方場地的減輕特殊傷害狀態，詳見該招式的 notes；這個狀態本身只減輕我方受到的傷害，引擎不計。",
      "細雪的凍結機率 10%，石盤「細雪：異常機率提升２」依官方效果資料成功率 ×３，變成 30%，依設定「有機率的追加效果」當作沒發生或發生。",
      "我要把溫度降低囉！的「自己發動拍組招式所需的行動數會減少１次」以 syncCd −1 表示。",
      "石盤「傷藥：ＨＰ回復招式回復量增加」、冰雹無效、我方為場地效果對象時攻擊招式↓Ｇ2只影響 HP 或我方受到的傷害，不影響輸出，未編碼，石盤保留原始說明。",
      "石盤有機率的效果（細雪：招式後招式計量槽增加３ 40%、傷藥：招式後招式次數回復２ 30%、我要把溫度降低囉！：招式後招式次數回復２ 30%）依設定「有機率的追加效果」當作沒發生或發生。",
      "專屬幸運技能：拍組專用潛能餅乾（PotentialLot 60144）為「寶可夢首次使出變化招式時場地招式計量槽加速」；塔專用潛能餅乾（PotentialLot 707005）三選一為被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
