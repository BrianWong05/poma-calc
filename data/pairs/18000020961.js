/* 訓練家＆雷公 — 來源：brybry 遊戲資料表（trainerId 18000020961，2026-12-14 取得，首次推出 2024-08-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "18000020961",
    "releaseDate": "2024-08-28",
    "name": "訓練家＆雷公",
    "short": "訓練家（雷公）",
    "mon": "雷公",
    "type": "electric",
    "weak": "ground",
    "role": "support",
    "exRole": null,
    "rarity": 5,
    "category": "bpMaster",
    "tags": [
      "電",
      "主角",
      "帕希歐"
    ],
    "themeSkills": [
      {"tag": "電", "hp": 60},
      {"tag": "主角", "hp": 13},
      {"tag": "帕希歐", "hp": 13}
    ],
    "stats": {
      "hp": [
        101,
        179,
        254,
        551,
        615,
        679,
        871
      ],
      "atk": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "def": [
        17,
        50,
        80,
        201,
        225,
        249,
        321
      ],
      "spa": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spd": [
        17,
        51,
        81,
        202,
        230,
        258,
        342
      ],
      "spe": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ]
    },
    "moves": [
      {
        "id": 84,
        "name": "電擊",
        "desc": "有１０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 17,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 19001,
        "name": "迷你傷藥Ｇ",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20
          }
        ]
      },
      {
        "id": 422,
        "name": "雷電牙",
        "desc": "有１０％的機率會讓對手陷入畏縮狀態。有１０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "phys",
        "power": 47,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 17017,
        "name": "與雷同馳",
        "desc": "提高我方全體拍組的速度３階段。提高我方全體拍組的擊中要害率１階段。",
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
            "stat": "spe",
            "n": 3
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 110300,
      "name": "搖撼雷鳴之電之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "electric",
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
        "id": 28021001,
        "name": "電之領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有電標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "電",
            "cap": 0.2
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 18116809,
        "name": "被攻擊時對手攻擊＆特攻下降９",
        "desc": "受到招式攻擊時，會降低剛才來攻擊自己的對手的攻擊和特攻１階段。",
        "triggers": [
          {
            "on": "hitByMove",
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
        "id": 22010602,
        "name": "異常狀態妨害機率提升２",
        "desc": "當招式的追加效果可使對手陷入異常狀態，或畏縮、混亂、束縛的狀態變化時，會提高該追加效果的成功率。",
        "statusChanceMultiplier": 3,
        "notes": "異常狀態妨害機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：電擊的麻痺 10% → 30%、雷電牙的畏縮 10% → 30%、雷電牙的麻痺 10% → 30%。依「有機率的追加效果」設定。"
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notes": "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未模擬。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800099001,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800099002,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800099003,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800099004,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800099005,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800099006,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800099007,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800099008,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800099009,
        "x": 1, "y": 2, "z": -3,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1800099010,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800099011,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1800099012,
        "x": 1, "y": 3, "z": -4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "電擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 84,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 84,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800099013,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1800099014,
        "x": 2, "y": 3, "z": -5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800099015,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "異常機率提升３",
        "kind": "passive",
        "effect": {
          "id": 22010103,
          "statusChanceMultiplier": 4,
          "statusFamily": "abnormal",
          "notes": "異常機率提升３：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（３階 ×４），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：電擊的麻痺 10% → 40%、雷電牙的麻痺 10% → 40%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1800099016,
        "x": 3, "y": 3, "z": -6,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "無傷上場時附帶回復",
        "kind": "passive",
        "effect": {
          "id": 17041601,
          "notes": "在 HP 全滿狀態上場時變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1800099017,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時攻擊提升Ｇ９",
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
        "cell": 1800099018,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800099019,
        "x": -3, "y": 0, "z": 3,
        "energy": 5,
        "orbs": 60,
        "name": "麻痺無效",
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ]
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1800099020,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800099021,
        "x": -2, "y": -1, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "雷電牙：威力+4",
        "kind": "power",
        "moveId": 422,
        "value": 4
      },
      {
        "cell": 1800099022,
        "x": -3, "y": -1, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "雷電牙：命中率+5",
        "kind": "accuracy",
        "moveId": 422,
        "value": 5
      },
      {
        "cell": 1800099023,
        "x": -1, "y": -2, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "雷電牙：威力+4",
        "kind": "power",
        "moveId": 422,
        "value": 4
      },
      {
        "cell": 1800099024,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "被攻擊時特防提升３",
        "kind": "passive",
        "effect": {
          "id": 18043303,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有４０％的機率會提高自己的特防１階段。"
      },
      {
        "cell": 1800099025,
        "x": -3, "y": -2, "z": 5,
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
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1800099026,
        "x": -1, "y": -3, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800099027,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800099028,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800099029,
        "x": 1, "y": -3, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "雷電牙：威力+4",
        "kind": "power",
        "moveId": 422,
        "value": 4
      },
      {
        "cell": 1800099030,
        "x": 3, "y": -4, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800099031,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "雷電牙：威力+4",
        "kind": "power",
        "moveId": 422,
        "value": 4
      },
      {
        "cell": 1800099032,
        "x": 1, "y": -4, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "雷電牙：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 422,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 422,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800099033,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "雷電牙：威力+4",
        "kind": "power",
        "moveId": 422,
        "value": 4
      },
      {
        "cell": 1800099034,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "與雷同馳：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 17017,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17017,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17017,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800099035,
        "x": 1, "y": -5, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "妨害機率提升１",
        "kind": "passive",
        "effect": {
          "id": 22010201,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：雷電牙的畏縮 10% → 20%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1800099036,
        "x": 3, "y": -6, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "首次上場時場地招式計量槽加速",
        "kind": "passive",
        "effect": {
          "id": 12010801,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1800099037,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "與雷同馳：招式後閃避率提升Ｇ１",
        "kind": "passive",
        "moveId": 17017,
        "effect": {
          "id": 18047301,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17017,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的閃避率１階段。"
      },
      {
        "cell": 1800099038,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800099039,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800099040,
        "x": -3, "y": 3, "z": 0,
        "energy": 5,
        "orbs": 60,
        "name": "畏縮無效",
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1800099041,
        "x": -2, "y": 3, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1800099042,
        "x": -1, "y": 3, "z": -2,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1800099043,
        "x": -3, "y": 4, "z": -1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1800099044,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "被攻擊時防禦提升３",
        "kind": "passive",
        "effect": {
          "id": 18043203,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有４０％的機率會提高自己的防禦１階段。"
      },
      {
        "cell": 1800099045,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後挺住",
        "kind": "passive",
        "effect": {
          "id": 17043401,
          "notes": "首次使出拍組招式時變成挺住狀態只影響我方 HP，引擎沒有挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1800099046,
        "x": -3, "y": 5, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "被攻擊時ＨＰ回復４",
        "kind": "passive",
        "effect": {
          "id": 11012904,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "self",
                  "percent": 6.25,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。"
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會回復自己的ＨＰ。"
      },
      {
        "cell": 1800099047,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "搖撼雷鳴之電之衝擊：威力+25",
        "kind": "power",
        "moveId": 110300,
        "value": 25
      },
      {
        "cell": 1800099048,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "搖撼雷鳴之電之衝擊：威力+25",
        "kind": "power",
        "moveId": 110300,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 bpMaster（Trainer 表 exclusivity 1、scoutMethod 2，和已收錄的 BP大師拍組相同；PoMaTools meta.exclusivity 994）。體系 輔助型（Trainer.role 2）；Trainer 表沒有 EX 欄位（exScheduleId NEVER），PoMaTools exRole -1，所以 exRole 為 null，也沒有 EX 造型。引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2024-08-28 取自 PoMaTools 的 _startDate（1724824800000，UTC 06:00），資料版本 brybry 2.75。",
      "這是主角（trainerBaseId 10700000，actor ch8000）的拍組。官方 lsd 的 trainer_name、trainer_verbose_name 都沒有 ch8000／這組 trainerId 的名稱，「訓練家」取自 PoMaTools 的 cnName；寶可夢名「雷公」取自 monster_name。選單把 name 以「＆」拆成訓練家和寶可夢兩行，同為主角的拍組訓練家欄位會一樣，所以 name 保留「訓練家＆雷公」，short（引擎紀錄和隊伍頁用）加上寶可夢名「訓練家（雷公）」才分得出來。",
      "沒有超級進化、極巨化、太晶化、超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），沒有專屬幸運技能（PotentialItem 沒有這組拍組的資料），saPassive 為 null、max 為 null、luckyExclusive 為空。",
      "「迷你傷藥Ｇ」是道具招式（Move.user Pokemon、u3 = 2，group item），「與雷同馳」是訓練家招式（Move.user Trainer）；兩者都不耗計量槽、使用次數 2 次。石盤上綁在這兩招的被動（招式次數回復、閃避率提升）因此用 afterTrainer 觸發。「與雷同馳」的「擊中要害率提高１階段」以 crit 階段 +1 表示。",
      "「電之領袖」依既有檔（10201000000 的飛行領袖）寫法：我方全體寶可夢招式威力 +10%，隊伍每多 1 對電標籤再 +5%、最多 +20%；減輕受傷的部分不影響輸出，未模擬。",
      "「電擊」的麻痺 10%、「雷電牙」的畏縮 10%、麻痺 10% 都是有機率的追加效果，引擎依「有機率的追加效果」設定（預設當作沒發生）；石盤「招式後招式計量槽增加３」40%、「招式後招式次數回復２」30% 同理。石盤「雷電牙：命中率+5」以 accuracy 格表示。",
      "沒有模擬的被動：附帶回復、HP 回復量增加、拍組招式後回復我方 HP、挺住、擊中要害無效只影響我方 HP 或受到的傷害。「首次拍組招式後招式次數回復１」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（和 PasioNavi 一樣）。沒有綁招式的「異常機率提升３」「妨害機率提升１」和被動「異常狀態妨害機率提升２」依「等級＋1」約定編碼，套用到所有寶可夢招式對應種類的追加效果，是推測。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
