/* 阿速＆貓頭夜鷹 — 來源：brybry 遊戲資料表（trainerId 10150000002，2026-12-14 取得，首次推出 2024-02-05）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10150000002",
    "releaseDate": "2024-02-05",
    "name": "阿速＆貓頭夜鷹",
    "short": "阿速",
    "mon": "貓頭夜鷹",
    "type": "flying",
    "weak": "electric",
    "role": "support",
    "exRole": "tech",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "飛行",
      "城都",
      "道館館主",
      "寶可全能競技賽"
    ],
    "themeSkills": [
      {
        "tag": "飛行",
        "hp": 60
      },
      {
        "tag": "城都",
        "hp": 13
      },
      {
        "tag": "道館館主",
        "hp": 13
      },
      {
        "tag": "寶可全能競技賽",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        102,
        183,
        261,
        569,
        633,
        697,
        889
      ],
      "atk": [
        9,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "def": [
        10,
        48,
        84,
        227,
        255,
        283,
        367
      ],
      "spa": [
        20,
        47,
        71,
        170,
        190,
        210,
        270
      ],
      "spd": [
        11,
        51,
        90,
        244,
        276,
        308,
        404
      ],
      "spe": [
        13,
        55,
        94,
        248,
        280,
        312,
        408
      ]
    },
    "moves": [
      {
        "id": 314,
        "name": "空氣利刃",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "flying",
        "cat": "spec",
        "power": 43,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "critStage": 1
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
        "id": 6048,
        "name": "催眠術・夢幻",
        "desc": "【開放條件】封印狀態下我方使出招式攻擊命中５次時【封印條件】使出此招式時招式必定會命中。讓對手全體拍組陷入畏縮、混亂或束縛中的任一狀態。讓對手全體拍組陷入睡眠狀態。提高我方全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。",
        "group": "buddy",
        "type": "psychic",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "status",
            "who": "opps",
            "randomKind": [
              "flinch",
              "confusion",
              "trap"
            ]
          },
          {
            "op": "status",
            "who": "opps",
            "kind": "sleep"
          },
          {
            "op": "stat",
            "who": "allies",
            "randomStat": [
              "atk",
              "def",
              "spa",
              "spd",
              "spe",
              "acc",
              "eva"
            ],
            "n": 1
          }
        ],
        "requires": {
          "k": "teamHits",
          "n": 5
        },
        "requiresLabel": "封印狀態下我方使出招式攻擊命中５次時",
        "notes": "開放條件「命中５次」以 teamHits 表示：連續攻擊每一下、全體攻擊每隻對手都算一次，使出後重新累計（計算方式的依據見 FORMAT.md）。封印條件「使出此招式時招式必定會命中」以 acc 0（必中）表示。「讓對手全體拍組陷入畏縮、混亂或束縛中的任一狀態」與「提高我方全體拍組的七種能力中的一種１階段」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 11508,
        "name": "還能繼續飛！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高我方全體拍組的防禦和特防２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 106200,
      "name": "無聲振翅之飛行光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "flying",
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
        "id": 18113409,
        "name": "寶可夢使出變化招式時攻擊下降Ｇ9",
        "desc": "在寶可夢使出變化招式時，會降低對手全體拍組的攻擊１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "stat",
                "who": "opps",
                "stat": "atk",
                "n": -1
              }
            ]
          }
        ],
        "notes": "「在寶可夢使出變化招式時」依 afterMove cat status 編碼；傷藥是道具類招式，只觸發 afterTrainer，不算。"
      },
      {
        "id": 18113509,
        "name": "寶可夢使出變化招式時特攻下降Ｇ9",
        "desc": "在寶可夢使出變化招式時，會降低對手全體拍組的特攻１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "stat",
                "who": "opps",
                "stat": "spa",
                "n": -1
              }
            ]
          }
        ],
        "notes": "「在寶可夢使出變化招式時」依 afterMove cat status 編碼；傷藥是道具類招式，只觸發 afterTrainer，不算。"
      },
      {
        "id": 17011101,
        "name": "睡眠無效Ｇ",
        "desc": "我方全體拍組不會陷入睡眠狀態。",
        "teamImmune": ["sleep"]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1015000200,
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
        "cell": 1015000201,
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
        "cell": 1015000202,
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
        "cell": 1015000203,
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
        "cell": 1015000204,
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
        "cell": 1015000205,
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
        "cell": 1015000206,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1015000207,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015000208,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015000209,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "空氣利刃：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 314,
        "value": 4
      },
      {
        "cell": 1015000210,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "空氣利刃：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 314,
        "value": 4
      },
      {
        "cell": 1015000211,
        "x": 1,
        "y": 3,
        "z": -4,
        "name": "空氣利刃：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 314,
        "value": 4
      },
      {
        "cell": 1015000212,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "空氣利刃：命中率+5",
        "energy": 3,
        "orbs": 36,
        "kind": "accuracy",
        "moveId": 314,
        "value": 5
      },
      {
        "cell": 1015000213,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "幽靈屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24011401,
          "notes": "減輕受到幽靈屬性招式攻擊時的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "可減輕受到幽靈屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1015000214,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "攻擊時攻擊提升Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18111509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1015000215,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1015000216,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "攻擊妨害狀態對手時ＨＰ回復9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11014509,
          "notes": "對手陷入畏縮、混亂或束縛時使出招式攻擊成功會回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1015000217,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015000218,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1015000219,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "空氣利刃：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 314,
        "value": 4
      },
      {
        "cell": 1015000220,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "空氣利刃：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 314,
        "value": 4
      },
      {
        "cell": 1015000221,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "空氣利刃：招式後招式計量槽增加2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 314,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 314,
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
        "cell": 1015000222,
        "x": -1,
        "y": -2,
        "z": 3,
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
        "cell": 1015000223,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "寶可夢出招後速度↑９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18040509,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「在寶可夢使出招式時」依 afterMove 編碼（訓練家招式和道具不算）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的速度１階段。"
      },
      {
        "cell": 1015000224,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "空氣利刃：攻擊時賦予畏縮３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 314,
        "effect": {
          "id": 17041303,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 314,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "說明寫 40% 機率讓對手陷入畏縮：依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有４０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1015000225,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "無傷上場時挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿的狀態上場時會變成挺住狀態：只影響我方 HP，引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1015000226,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1015000227,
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
        "cell": 1015000228,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015000229,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015000230,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1015000231,
        "x": 1,
        "y": -4,
        "z": 3,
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
        "cell": 1015000232,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015000233,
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
        "cell": 1015000234,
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
        "cell": 1015000235,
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
        "cell": 1015000236,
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
        "cell": 1015000237,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015000238,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015000239,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "命中率下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020601,
          "statImmune": [
            "acc"
          ]
        },
        "encoded": true,
        "desc": "命中率不會降低。"
      },
      {
        "cell": 1015000240,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015000241,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "還能繼續飛！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11508,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11508,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11508,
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
        "cell": 1015000242,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1015000243,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "拍組招式後附帶回復Ｇ",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17043301,
          "notes": "拍組招式後讓我方全體附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1015000244,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "攻擊時特攻提升Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18111609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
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
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1015000245,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "首次拍組招式後計數加速1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1015000246,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "無聲振翅之飛行光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 106200,
        "value": 25
      },
      {
        "cell": 1015000247,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "無聲振翅之飛行光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 106200,
        "value": 25
      }
    ],
    "luckyExclusive": [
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        ]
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
        ]
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 輔助型、EX體系 技術型（PoMaTools meta.role 2、exRole 3）。首次推出日期 2024-02-05 取自 PoMaTools 的 _startDate（1707112800000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "「空氣利刃」說明為「容易擊中要害」，以 critStage 1 表示；目標為對手全體（oppAll）。",
      "「傷藥」為道具類招式（group item）；石盤「傷藥：ＨＰ回復招式回復量增加」不影響輸出，未編碼。",
      "「催眠術・夢幻」的開放條件以 requires teamHits 5 表示；畏縮／混亂／束縛擇一與七種能力擇一的隨機效果依「隨機抽選的效果」設定（預設當作沒發生），對手全體睡眠是確定的效果。",
      "被動「寶可夢使出變化招式時攻擊／特攻下降Ｇ９」（PassiveSkill 18113409、18113509）各降低對手全體 1 階，依 afterMove cat status 觸發；訓練家招式與道具不算。",
      "石盤 24011401（幽靈屬性防守）、11014509、11010201（傷藥回復量增加）、17043301（拍組招式後附帶回復）不影響輸出或引擎沒有對應觸發，未編碼；「解除異常狀態」「解除妨害狀態」以 cureFirst 記錄。",
      "「招式後招式次數回復２」（30%）、「空氣利刃：招式後招式計量槽增加２」（30%）、「空氣利刃：攻擊時賦予畏縮３」（40%）依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得 1 種（三選一的塔專用潛能餅乾 itemId 540000000481，PotentialLot 707005：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３）。",
      "無超級進化、極巨化、太晶化或形態轉換；道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
