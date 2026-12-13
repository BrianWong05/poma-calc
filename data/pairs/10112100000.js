/* 美極套裝阿響＆洛奇亞 — 來源：brybry 遊戲資料表（trainerId 10112100000，2026-12-13 取得，首次推出 2022-05-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10112100000",
    "releaseDate": "2022-05-30",
    "name": "美極套裝阿響＆洛奇亞",
    "short": "美極套裝阿響",
    "mon": "洛奇亞",
    "type": "flying",
    "weak": "ghost",
    "role": "strikeS",
    "rarity": 5,
    "category": "master",
    "exRole": "field",
    "tags": [
      "飛行",
      "城都",
      "主角",
      "美極套裝",
      "圍巾"
    ],
    "themeSkills": [
      {
        "tag": "飛行",
        "type": "flying",
        "atk": 30
      },
      {
        "tag": "城都",
        "atk": 8
      },
      {
        "tag": "主角",
        "atk": 8
      },
      {
        "tag": "美極套裝",
        "atk": 9
      },
      {
        "tag": "圍巾",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        100,
        185,
        266,
        585,
        653,
        721,
        925
      ],
      "atk": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "def": [
        10,
        28,
        46,
        112,
        124,
        136,
        172
      ],
      "spa": [
        20,
        72,
        120,
        318,
        358,
        398,
        518
      ],
      "spd": [
        10,
        28,
        46,
        112,
        124,
        136,
        172
      ],
      "spe": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ]
    },
    "moves": [
      {
        "id": 177,
        "name": "氣旋攻擊",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "flying",
        "cat": "spec",
        "power": 135,
        "acc": 95,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "critStage": 1
      },
      {
        "id": 19030,
        "name": "特攻強化",
        "desc": "提高自己的特攻２階段。",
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
            "stat": "spa",
            "n": 2
          }
        ]
      },
      {
        "id": 250,
        "name": "潮旋",
        "desc": "讓對手陷入束縛狀態。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 38,
        "acc": 85,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "trap"
          }
        ]
      },
      {
        "id": 11121,
        "name": "以此定高下！",
        "desc": "有５０％的機率會讓自己發動拍組招式所需的行動數減少１次。提高自己的命中率１階段。讓自己變成下次必中要害狀態。提高自己的下次特殊招式威力增強３階段。",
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
            "op": "syncCd",
            "n": -1,
            "chance": 0.5
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1
          },
          {
            "op": "critNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "spec",
            "n": 3
          }
        ],
        "notes": "「有５０％的機率會讓自己發動拍組招式所需的行動數減少１次」依「有機率的追加效果」設定決定當作沒發生或發生。"
      }
    ],
    "sync": {
      "id": 88300,
      "name": "閃耀靈魂之氣旋攻擊",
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
        "id": 28010901,
        "name": "城都的信念",
        "desc": "提高我方全體拍組的特殊招式威力２０％。減輕我方全體拍組受到特殊招式攻擊時的傷害２５％。當我方隊伍中擁有城都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "城都",
            "cat": "spec",
            "cap": 0.5
          }
        ],
        "notes": "我方受特殊招式攻擊時的減傷尚未模擬。"
      },
      {
        "id": 23010601,
        "name": "寶可夢招式全體化",
        "desc": "當使出對象為自己或１隻寶可夢的寶可夢招式成功時，該招式的對象會變成全體。受到此被動技能效果影響的招式，即使對象為複數，招式的威力與追加效果的成功率也不會降低。",
        "targetsAllScope": "move"
      },
      {
        "id": 13060709,
        "name": "寶可夢招式及拍組招式後招式次數回復９",
        "desc": "在寶可夢使出招式時，會幫自己的招式的使用次數回復１次。使出拍組招式後，會幫自己的招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 19030,
                "n": 1
              }
            ]
          },
          {
            "on": "afterSync",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 19030,
                "n": 1
              }
            ]
          }
        ],
        "notes": "「幫自己的招式的使用次數回復１次」沒有指明是哪一招：這組拍組有使用次數限制的只有「特攻強化」（２次）和訓練家招式「以此定高下！」（１次），這裡只編碼回復特攻強化；訓練家招式不算寶可夢招式，未編碼。特攻強化本身是道具類招式，使用時不會再觸發「寶可夢使出招式時」。"
      },
      {
        "id": 16014401,
        "name": "依特攻升幅拍組招式↑",
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。",
        "power": [
          {
            "scope": "sync",
            "stat": "spa",
            "perStage": 0.16666666666666666,
            "cap": 1
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011210000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011210001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011210002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011210003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011210004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011210005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011210006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011210007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011210008,
        "x": 3, "y": 1, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "氣旋攻擊：命中率+5",
        "kind": "accuracy",
        "moveId": 177,
        "value": 5
      },
      {
        "cell": 1011210009,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011210010,
        "x": 2, "y": 2, "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "氣旋攻擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 177,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 177,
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
        "cell": 1011210011,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "氣旋攻擊：威力+2",
        "kind": "power",
        "moveId": 177,
        "value": 2
      },
      {
        "cell": 1011210012,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "氣旋攻擊：威力+2",
        "kind": "power",
        "moveId": 177,
        "value": 2
      },
      {
        "cell": 1011210013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "氣旋攻擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 177,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 177,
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
        "cell": 1011210014,
        "x": 3, "y": 3, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1011210015,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手妨害狀態時拍組招式提升５",
        "kind": "passive",
        "effect": {
          "id": 16014505,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "targetInterference"
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛時拍組招式威力 +50%（階級 5 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1011210016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後賦予特殊增強(１)９",
        "kind": "passive",
        "effect": {
          "id": 17048609,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1011210017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011210018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011210019,
        "x": -3, "y": -1, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "潮旋：命中率+5",
        "kind": "accuracy",
        "moveId": 250,
        "value": 5
      },
      {
        "cell": 1011210020,
        "x": -1, "y": -2, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "潮旋：威力+4",
        "kind": "power",
        "moveId": 250,
        "value": 4
      },
      {
        "cell": 1011210021,
        "x": -2, "y": -2, "z": 4,
        "energy": 7,
        "orbs": 84,
        "name": "潮旋：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 250,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 250,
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
        "cell": 1011210022,
        "x": -3, "y": -2, "z": 5,
        "energy": 3,
        "orbs": 36,
        "name": "潮旋：威力+4",
        "kind": "power",
        "moveId": 250,
        "value": 4
      },
      {
        "cell": 1011210023,
        "x": -1, "y": -3, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "對手妨害狀態時威力↑２",
        "kind": "passive",
        "effect": {
          "id": 13012202,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "targetInterference"
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛時招式威力 +20%（階級 2 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1011210024,
        "x": -2, "y": -3, "z": 5,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "潮旋：命中率+10",
        "kind": "accuracy",
        "moveId": 250,
        "value": 10
      },
      {
        "cell": 1011210025,
        "x": -3, "y": -3, "z": 6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "下雨時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12010102,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "rain"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1011210026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "必中化",
        "kind": "passive",
        "effect": {
          "id": 13030101,
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1011210027,
        "x": -2, "y": -4, "z": 6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "下雨時拍組招式提升３",
        "kind": "passive",
        "effect": {
          "id": 16011203,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": "rain"
            }
          ],
          "notes": "下雨時拍組招式威力 +30%（階級 3 × 10%）。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高拍組招式的威力。"
      },
      {
        "cell": 1011210028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011210029,
        "x": 3, "y": -2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "潮旋：威力+4",
        "kind": "power",
        "moveId": 250,
        "value": 4
      },
      {
        "cell": 1011210030,
        "x": 2, "y": -2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "潮旋：威力+4",
        "kind": "power",
        "moveId": 250,
        "value": 4
      },
      {
        "cell": 1011210031,
        "x": 1, "y": -2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "潮旋：威力+4",
        "kind": "power",
        "moveId": 250,
        "value": 4
      },
      {
        "cell": 1011210032,
        "x": 3, "y": -3, "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "下雨時ＨＰ回復１",
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當天氣為下雨時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1011210033,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "特攻強化：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19030,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19030,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19030,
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
        "cell": 1011210034,
        "x": 1, "y": -3, "z": 2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "閃耀靈魂之氣旋攻擊：威力+25",
        "kind": "power",
        "moveId": 88300,
        "value": 25
      },
      {
        "cell": 1011210035,
        "x": 3, "y": -4, "z": 1,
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
        "cell": 1011210036,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "無傷時寶可夢招式及拍組招式傷害↓５",
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "在ＨＰ全滿時，會減輕受到招式或拍組招式攻擊時的傷害。"
      },
      {
        "cell": 1011210037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011210038,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011210039,
        "x": -2, "y": 2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "氣旋攻擊：威力+2",
        "kind": "power",
        "moveId": 177,
        "value": 2
      },
      {
        "cell": 1011210040,
        "x": -1, "y": 2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "氣旋攻擊：威力+2",
        "kind": "power",
        "moveId": 177,
        "value": 2
      },
      {
        "cell": 1011210041,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "氣旋攻擊：威力+2",
        "kind": "power",
        "moveId": 177,
        "value": 2
      },
      {
        "cell": 1011210042,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "以此定高下！：招式後速度提升１",
        "kind": "passive",
        "moveId": 11121,
        "effect": {
          "id": 18046201,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11121,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的速度１階段。"
      },
      {
        "cell": 1011210043,
        "x": -1, "y": 3, "z": -2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "閃耀靈魂之氣旋攻擊：威力+25",
        "kind": "power",
        "moveId": 88300,
        "value": 25
      },
      {
        "cell": 1011210044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "以此定高下！：招式後下次不消耗計量槽４",
        "kind": "passive",
        "moveId": 11121,
        "effect": {
          "id": 17046504,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11121,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50％ 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1011210045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "以此定高下！：招式後賦予特殊增強(１)２",
        "kind": "passive",
        "moveId": 11121,
        "effect": {
          "id": 17048702,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11121,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1011210046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "閃耀靈魂之氣旋攻擊：威力+25",
        "kind": "power",
        "moveId": 88300,
        "value": 25
      },
      {
        "cell": 1011210047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "閃耀靈魂之氣旋攻擊：威力+25",
        "kind": "power",
        "moveId": 88300,
        "value": 25
      },
      {
        "cell": 1011210049,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "首次上場時計數加速３＆特攻４↑",
        "kind": "passive",
        "effect": {
          "id": 15016504,
          "triggers": [
            {
              "on": "battleStart",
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
          ]
        },
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少３次。首次上場時，會提高自己的特攻４階段。"
      },
      {
        "cell": 1011210050,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "到達極點的爆炸氣浪",
        "kind": "passive",
        "effect": {
          "id": 99045801,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "upNext",
                  "n": 3,
                  "cat": "spec",
                  "who": "self"
                },
                {
                  "op": "upNext",
                  "n": 5,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "PassiveSkillChild：17097209 訓練家出招後賦予特殊增強(３)、17097309 訓練家出招後賦予拍組招式增強(５)；依既有「在訓練家使出招式時」的編碼，只算自己的訓練家招式。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的下次特殊招式威力增強３階段。在訓練家使出招式時，會提高自己的下次拍組招式威力增強５階段。"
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
      }
    ],
    "notes": [
      "Trainer 表 role 1、PoMaTools exRole 5：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeS、exRole field。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，這組拍組在 ScoutPickup 裡只出現在 includePairTypes 只有 MasterFair 的搜尋（美極套裝精選），所以歸類為大師；首次推出日期 2022-05-30 取自 PoMaTools 的 _startDate（UTC）。",
      "「城都的信念」減輕我方全體受到特殊招式攻擊時的傷害（含城都標籤加成）只影響我方受傷，未模擬。",
      "「寶可夢招式全體化」用 targetsAllScope: move：氣旋攻擊和潮旋（原本打單體）改打對手全體，威力和追加效果的成功率不減；潮旋的束縛也會套到全體。",
      "「寶可夢招式及拍組招式後招式次數回復９」的回復對象遊戲說明沒寫，只編碼回復特攻強化，見該被動的 notes。",
      "石盤「對手妨害狀態時威力↑２」「對手妨害狀態時拍組招式提升５」的 +20%／+50% 依通用規則階級 × 10%（見 FORMAT.md），遊戲資料沒有直接給百分比。",
      "石盤「下雨時ＨＰ回復１」「無傷時寶可夢招式及拍組招式傷害↓５」只影響我方 HP 或受傷，未編碼。",
      "石盤「招式後招式計量槽增加３」是 40％ 機率、「招式後招式次數回復２」是 30％ 機率、「以此定高下！」的「下次不消耗計量槽４」是 50％、「賦予特殊增強(１)２」是 30％，都依「有機率的追加效果」設定。",
      "氣旋攻擊「命中率+５」「潮旋：命中率+５／＋１０」的命中率加成 kind 為 accuracy（引擎讀取 cell.value 加到招式命中率，上限 100）。",
      "石盤「到達極點的爆炸氣浪」（PassiveSkillChild 17097209、17097309）依既有「在訓練家使出招式時」的編碼，只在自己的訓練家招式（以此定高下！）後觸發。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用的潛能餅乾（itemId 540000000362，三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
