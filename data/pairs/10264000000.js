/* 小智＆皮卡丘 — 來源：brybry 遊戲資料表（trainerId 10264000000，2026-12-13 取得，首次推出 2022-08-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10264000000",
    "releaseDate": "2022-08-28",
    "name": "小智＆皮卡丘",
    "short": "小智",
    "mon": "皮卡丘",
    "type": "electric",
    "weak": "ground",
    "role": "strikeS",
    "rarity": 5,
    "category": "master",
    "exRole": null,
    "tags": [
      "電",
      "關都",
      "主角",
      "真新鎮",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "電",
        "type": "electric",
        "atk": 30
      },
      {
        "tag": "關都",
        "atk": 8
      },
      {
        "tag": "主角",
        "atk": 8
      },
      {
        "tag": "真新鎮",
        "atk": 9
      },
      {
        "tag": "鬥志昂揚",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        102,
        186,
        264,
        583,
        651,
        719,
        923
      ],
      "atk": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "def": [
        8,
        28,
        46,
        123,
        139,
        155,
        203
      ],
      "spa": [
        18,
        81,
        141,
        383,
        435,
        487,
        643
      ],
      "spd": [
        8,
        28,
        46,
        123,
        139,
        155,
        203
      ],
      "spe": [
        16,
        50,
        83,
        215,
        243,
        271,
        355
      ]
    },
    "moves": [
      {
        "id": 87,
        "name": "打雷",
        "desc": "當天氣為下雨時，攻擊必定會命中。有３０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 124,
        "acc": 70,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "sureHitIf": "rain",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "paralysis",
            "chance": 0.3
          }
        ],
        "notes": "「有３０％的機率會讓對手陷入麻痺狀態」依「有機率的追加效果」設定決定當作沒發生或發生；「當天氣為下雨時，攻擊必定會命中」以 sureHitIf 表示（被動「小智的熱忱」另讓打雷必定命中）。"
      },
      {
        "id": 12640,
        "name": "我絕不認輸！",
        "desc": "回復自己的ＨＰ，約為自己最大ＨＰ的２０％。幫自己增加６條招式計量槽。讓自己變成附帶回復狀態。讓自己變成下次效果絕佳威力提升狀態。讓自己變成下次傷害防禦狀態。",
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
            "op": "healMaxHp",
            "percent": 20
          },
          {
            "op": "gauge",
            "n": 6
          },
          {
            "op": "seNext",
            "who": "self"
          }
        ],
        "notes": "回復自己約 20％ 的 HP 用 healMaxHp 表示；「附帶回復狀態」是持續回復 HP、「下次傷害防禦狀態」只影響受到的傷害，都未模擬。"
      },
      {
        "id": 6001,
        "name": "友情十萬伏特",
        "desc": "【開放條件】自己使出３次招式時【封印條件】無攻擊必定會命中。使用最多６條自己的招式計量槽。使用的量越多，威力就越大。",
        "group": "buddy",
        "type": "electric",
        "cat": "spec",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "opp1",
        "requires": {
          "k": "ownMoves",
          "n": 3
        },
        "requiresLabel": "自己要先使出３次招式",
        "variableGauge": 6,
        "powerByGaugeSpent": 0.25,
        "notes": "「使用的量越多，威力就越大」遊戲資料沒有倍率，PoMaTools 和 PasioNavi 一致（2026-12-19 核對）：每用 1 格威力 +25%，基礎威力 400，用 1～6 格是 500～1000（×1.25～×2.5）。PoMaTools 的寫法是威力 %＝格數×25＋100，乘在招式威力上；PasioNavi 先換成這個威力表（招式等級 1），再套用招式等級加成。所以招式等級提高時也是同樣倍率，等級 5 用 6 格是 1200，兩站一致。以 powerByGaugeSpent 0.25 表示。"
      },
      {
        "id": 12649,
        "name": "使出全力上吧！",
        "desc": "提高自己的特攻４階段。提高自己的擊中要害率３階段。在自己的ＨＰ剩下一半以上時，還會再提高自己的特攻和速度２階段。",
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
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 2,
            "if": "hpAtLeastHalf"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 2,
            "if": "hpAtLeastHalf"
          }
        ],
        "notes": "特攻提高４階段；「ＨＰ剩下一半以上時再提高特攻和速度２階段」以 if: hpAtLeastHalf（自己的 HP 50% 以上）表示。"
      }
    ],
    "sync": {
      "id": 55101,
      "name": "與最棒的朋友釋放之千萬伏特",
      "desc": "除了特定情況之外，只要攻擊命中就必定會擊中要害。",
      "group": "sync",
      "type": "electric",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "alwaysCrit": true
    },
    "max": null,
    "passives": [
      {
        "id": 28011301,
        "name": "關都的信念",
        "desc": "提高我方全體拍組的特殊招式威力２０％。減輕我方全體拍組受到特殊招式攻擊時的傷害２５％。當我方隊伍中擁有關都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "關都",
            "cat": "spec",
            "cap": 0.5
          }
        ],
        "notes": "我方受特殊招式攻擊時的減傷尚未模擬。"
      },
      {
        "id": 99011401,
        "name": "小智的熱忱",
        "desc": "提高自己的「打雷」的威力。使出自己的「打雷」時，會減少使用１條招式計量槽。自己的「打雷」必定會命中。",
        "sureHit": true,
        "gaugeCostDown": 1,
        "power": [{ "scope": "move", "moveId": 87, "value": 0.3 }],
        "notes": "必中以 sureHit 表示、減少使用 1 條招式計量槽以 gaugeCostDown: 1 表示（這組拍組唯一有消耗計量槽的攻擊招式是打雷，所以和「只限打雷」等效）；「提高自己的打雷的威力」遊戲資料沒有倍率數字，照 PoMaTools：打雷 +30%。"
      },
      {
        "id": 99011501,
        "name": "小智的毅力",
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。除了特定情況之外，首次以挺住的效果使ＨＰ剩下１時，會讓自己再次變成挺住狀態。",
        "notes": "挺住狀態（HP 全滿上場時變成挺住、首次以挺住使 HP 剩下 1 時再次挺住）引擎沒有，未模擬。"
      },
      {
        "id": 17049402,
        "name": "首次危機時賦予特殊增強２",
        "desc": "首次陷入危機時，會提高自己的下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "firstPinch",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ],
        "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1026400000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026400001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1026400002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1026400003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1026400004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1026400005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1026400006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1026400007,
        "x": 2, "y": 1, "z": -3,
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
        "cell": 1026400008,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1026400009,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1026400010,
        "x": 2, "y": 2, "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "打雷：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 87,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 87,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1026400011,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "打雷：威力+2",
        "kind": "power",
        "moveId": 87,
        "value": 2
      },
      {
        "cell": 1026400012,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "打雷：威力+2",
        "kind": "power",
        "moveId": 87,
        "value": 2
      },
      {
        "cell": 1026400013,
        "x": 2, "y": 3, "z": -5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "打雷：異常機率提升１",
        "kind": "passive",
        "moveId": 87,
        "effect": {
          "id": 22010101,
          "statusChanceMultiplier": 2,
          "statusFamily": "abnormal",
          "notes": "妨害機率提升１：沿用引擎和其他拍組石盤的讀法，成功率倍率 ＝ 階級＋１（１階 ×２）；遊戲資料沒有直接寫倍率，這是比照既有編碼的推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1026400014,
        "x": 3, "y": 3, "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1026400015,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手麻痺時拍組招式↑８",
        "kind": "passive",
        "effect": {
          "id": 16011008,
          "power": [
            {
              "scope": "sync",
              "value": 0.8,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "對手麻痺時拍組招式威力 +80%（階級 ８ × 10%，通用規則，遊戲資料沒有直接給百分比）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1026400016,
        "x": 2, "y": 4, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "拍組招式後招式計量槽增加６",
        "kind": "passive",
        "effect": {
          "id": 12020206,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "gauge",
                  "n": 6
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己增加６條招式計量槽。"
      },
      {
        "cell": 1026400017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1026400018,
        "x": -2, "y": -1, "z": 3,
        "energy": 5,
        "orbs": 60,
        "name": "速度下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020501,
          "statImmune": [
            "spe"
          ]
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1026400019,
        "x": -3, "y": -1, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1026400020,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026400021,
        "x": -2, "y": -2, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "打雷：威力+2",
        "kind": "power",
        "moveId": 87,
        "value": 2
      },
      {
        "cell": 1026400022,
        "x": -3, "y": -2, "z": 5,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1026400023,
        "x": -1, "y": -3, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "打雷：威力+2",
        "kind": "power",
        "moveId": 87,
        "value": 2
      },
      {
        "cell": 1026400024,
        "x": -2, "y": -3, "z": 5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "電氣場地時ＨＰ回復１",
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1026400025,
        "x": -3, "y": -3, "z": 6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "電氣場地時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12010602,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1026400026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "特攻提升時拍組招式威力提升８",
        "kind": "passive",
        "effect": {
          "id": 16013308,
          "power": [
            {
              "scope": "sync",
              "value": 0.8,
              "cond": {
                "k": "selfStatUp",
                "stat": "spa"
              }
            }
          ],
          "notes": "自己的特攻提高時拍組招式威力 +80%（階級 ８ × 10%，通用規則，遊戲資料沒有直接給百分比）。"
        },
        "encoded": true,
        "desc": "當自己的特攻提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1026400027,
        "x": -2, "y": -4, "z": 6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "首次拍組招式後訓練家招式次數回復１",
        "kind": "passive",
        "effect": {
          "id": 16020601,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "who": "self",
                  "moveId": 12640,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "who": "self",
                  "moveId": 12649,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「幫自己的訓練家招式的使用次數回復１次」沒有指明是哪一招：這組拍組的兩個訓練家招式（我絕不認輸！、使出全力上吧！，各 1 次）都回復。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      },
      {
        "cell": 1026400028,
        "x": 2, "y": -1, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "特攻下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1026400029,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1026400030,
        "x": 2, "y": -2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1026400031,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026400032,
        "x": 3, "y": -3, "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "我絕不認輸！：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 12640,
        "effect": null,
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1026400033,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "我絕不認輸！：出招後解除異常狀態９",
        "kind": "passive",
        "moveId": 12640,
        "effect": {
          "id": 17031309,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12640,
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
        "desc": "招式成功時，會解除自己的異常狀態。"
      },
      {
        "cell": 1026400034,
        "x": 1, "y": -3, "z": 2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "與最棒的朋友釋放之千萬伏特：威力+25",
        "kind": "power",
        "moveId": 55101,
        "value": 25
      },
      {
        "cell": 1026400035,
        "x": 3, "y": -4, "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "我絕不認輸！：招式後計數加速９",
        "kind": "passive",
        "moveId": 12640,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12640,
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
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1026400036,
        "x": 2, "y": -4, "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "我絕不認輸！：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 12640,
        "effect": null,
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1026400037,
        "x": -2, "y": 1, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "打雷：威力+2",
        "kind": "power",
        "moveId": 87,
        "value": 2
      },
      {
        "cell": 1026400038,
        "x": -3, "y": 2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "打雷：威力+2",
        "kind": "power",
        "moveId": 87,
        "value": 2
      },
      {
        "cell": 1026400039,
        "x": -2, "y": 2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "使出全力上吧！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12649,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12649,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12649,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1026400040,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1026400041,
        "x": -3, "y": 3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "首次危機時閃避率提升３",
        "kind": "passive",
        "effect": {
          "id": 18042603,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 3
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）；閃避率不影響輸出。"
        },
        "encoded": true,
        "desc": "首次陷入危機時，會提高自己的閃避率３階段。"
      },
      {
        "cell": 1026400042,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1026400043,
        "x": -1, "y": 3, "z": -2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "與最棒的朋友釋放之千萬伏特：威力+25",
        "kind": "power",
        "moveId": 55101,
        "value": 25
      },
      {
        "cell": 1026400044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "打雷：危機時威力提升５",
        "kind": "passive",
        "moveId": 87,
        "effect": {
          "id": 13010105,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "pinch",
              "moveId": 87
            }
          ],
          "notes": "危機（HP 不超過最大值的三分之一）時打雷威力 +50%：遊戲資料沒有倍率數字，依通用規則等級 × 10%，條件 pinch，和冠軍瑪俐「危機時威力提升３」的寫法相同。"
        },
        "encoded": true,
        "desc": "在陷入危機時，會提高招式的威力。"
      },
      {
        "cell": 1026400045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次危機時計數加速３",
        "kind": "passive",
        "effect": {
          "id": 15012103,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "syncCd",
                  "n": -3
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時，會讓發動拍組招式所需的行動數減少３次。"
      },
      {
        "cell": 1026400046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "與最棒的朋友釋放之千萬伏特：威力+25",
        "kind": "power",
        "moveId": 55101,
        "value": 25
      },
      {
        "cell": 1026400047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "與最棒的朋友釋放之千萬伏特：威力+25",
        "kind": "power",
        "moveId": 55101,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "Trainer 表 role 1、PoMaTools exRole -1（無）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeS、exRole null。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，這組拍組在 ScoutPickup 裡只出現在 includePairTypes 只有 MasterFair 的搜尋（event_4080_1W_FesPickup_01／02），所以歸類為大師；首次推出日期 2022-08-28 取自 PoMaTools 的 _startDate（UTC）。",
      "Trainer 表和 PoMaTools 都沒有超覺醒、EX 體系（exRole -1）；Trainer 表沒有 verbose 名稱，名稱取 trainer_name。PoMaTools 沒有這組拍組的專屬幸運技能，PotentialItem 表也沒有對應的餅乾，所以 luckyExclusive 為空。",
      "「關都的信念」減輕我方全體受到特殊招式攻擊時的傷害（含關都標籤加成）只影響我方受傷，未模擬。",
      "「小智的熱忱」：必中、打雷減少 1 條計量槽；提高打雷威力的倍率遊戲資料沒有數字，照 PoMaTools 打雷 +30%（加算區，見該被動備註）。石盤「打雷：危機時威力提升５」以 pinch 條件（HP 不超過最大值的三分之一）編碼，+50% 依通用規則等級 × 10%。「首次危機時賦予特殊增強２」及石盤的首次危機時閃避率提升３、首次危機時計數加速３以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）編碼。「小智的毅力」（挺住）引擎沒有挺住狀態，未模擬。",
      "我絕不認輸！的附帶回復狀態、下次傷害防禦狀態和石盤的「ＨＰ回復招式回復量增加１」「電氣場地時ＨＰ回復１」只影響我方 HP 或受傷，未編碼。「出招後解除異常狀態９」用引擎的 cure 表示。",
      "使出全力上吧！「ＨＰ剩下一半以上時」的額外特攻和速度提升以 hpAtLeastHalf 條件（自己的 HP 50% 以上）判斷。",
      "石盤「對手麻痺時拍組招式↑８」「特攻提升時拍組招式威力提升８」的 +80% 依通用規則階級 × 10%（見 FORMAT.md），遊戲資料沒有直接給百分比；「異常機率提升１」比照既有拍組檔，成功率倍率 ＝ 階級＋１。",
      "石盤「招式後招式計量槽增加３」40％、「招式後招式次數回復２」30％ 都依「有機率的追加效果」設定。",
      "石盤「首次拍組招式後訓練家招式次數回復１」沒有寫明是哪一個訓練家招式，所以我絕不認輸！和使出全力上吧！都回復 1 次。",
      "石盤「電氣場地時招式計量槽加速２」以 gaugeAccel 表示；麻痺無效、速度下降無效、特攻下降無效以 immune／statImmune 表示，「解除妨害狀態」以 cureFirst 表示。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
