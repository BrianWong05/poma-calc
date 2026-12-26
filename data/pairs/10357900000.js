/* 阿爾套裝烏栗＆蜜集大蛇 — 來源：brybry 遊戲資料表（trainerId 10357900000，2026-12-23 取得，v2.76.0 新增，首次推出 2027-01-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10357900000",
    "releaseDate": "2027-01-15",
    "name": "阿爾套裝烏栗＆蜜集大蛇",
    "short": "阿爾套裝烏栗",
    "mon": "蜜集大蛇",
    "type": "grass",
    "weak": "ice",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "strikeS",
    "tags": [
      "草",
      "帕底亞",
      "勁敵",
      "阿爾套裝",
      "藍莓學園"
    ],
    "themeSkills": [
      {"tag": "草", "hp": 24, "type": "grass", "atk": 24},
      {"tag": "帕底亞", "hp": 7, "atk": 4},
      {"tag": "勁敵", "hp": 7, "atk": 4},
      {"tag": "阿爾套裝", "hp": 8, "atk": 5},
      {"tag": "藍莓學園", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        110,
        188,
        263,
        560,
        624,
        688,
        880
      ],
      "atk": [
        20,
        78,
        132,
        352,
        400,
        448,
        592
      ],
      "def": [
        20,
        47,
        71,
        170,
        190,
        210,
        270
      ],
      "spa": [
        20,
        78,
        132,
        352,
        400,
        448,
        592
      ],
      "spd": [
        15,
        39,
        60,
        148,
        168,
        188,
        248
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
        "id": 6255,
        "name": "能量球・聖命",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】無攻擊必定會命中。降低對手的特防３階段。有５０％的機率威力會變成１．５倍。",
        "group": "buddy",
        "type": "grass",
        "cat": "spec",
        "power": 300,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "opensOnceStatRaised": "spa",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -3
          }
        ],
        "chanceBonus": {
          "chance": 0.5,
          "powerMult": 1.5
        },
        "notes": "「有５０％的機率威力會變成１．５倍」依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 18500,
        "name": "文柚果",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的２０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 3,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 20
          }
        ]
      },
      {
        "id": 6256,
        "name": "糖漿炸彈・神魂",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】無攻擊必定會命中。降低對手的速度３階段。",
        "group": "buddy",
        "type": "grass",
        "cat": "spec",
        "power": 1000,
        "acc": 0,
        "gauge": 3,
        "uses": 1,
        "target": "opp1",
        "requires": {
          "k": "teamSyncUsed"
        },
        "requiresLabel": "我方隊伍使出１次拍組招式時",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -3
          }
        ]
      },
      {
        "id": 13579,
        "name": "哇咧有夠開心！",
        "desc": "自己發動拍組招式所需的行動數會減少２次。提高自己的下次拍組招式威力增強５階段。讓自己變成挺住狀態。",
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
            "n": -2
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "sync",
            "n": 5
          }
        ],
        "notes": "「讓自己變成挺住狀態」：引擎沒有追蹤挺住狀態，未模擬。"
      }
    ],
    "sync": {
      "id": 128200,
      "name": "山川草木的神招之糖漿炸彈",
      "desc": "對手的特防降低得越多，威力就越大。",
      "group": "sync",
      "type": "grass",
      "cat": "spec",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "spd"
      ],
      "notes": "「對手的特防降低得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops 計算（降低階數 ÷ 6，最多 ×2）。"
    },
    "max": null,
    "passives": [
      {
        "id": 29011601,
        "name": "碧綠神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有草標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "草",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 29021601,
        "name": "碧綠制裁",
        "desc": "首次上場時，會提高我方全體拍組的草屬性抵抗１階段。首次上場時，會降低對手全體拍組的草屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "resistance",
                "who": "allies",
                "type": "grass",
                "n": 1
              },
              {
                "op": "rebuff",
                "who": "opps",
                "type": "grass",
                "n": -1
              }
            ]
          }
        ],
        "notes": "「提高我方全體拍組的草屬性抵抗１階段」會影響同隊的小春（2026週年慶）：蒼翠萬頃之棘藤棒依自己的草屬性抵抗提高威力。我方受到的傷害引擎不計。"
      },
      {
        "id": 99053301,
        "name": "７重心靈相通之際",
        "desc": "首次上場時，會提高自己的特攻６階段。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 6
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：18120506 首次上場時特攻↑６、18051501 寶可夢招式及拍組招式擊中要害化。"
      },
      {
        "id": 99053401,
        "name": "出大絕招前先吃飽",
        "desc": "使出拍組招式時，會減少自己的「文柚果」的使用次數１次並發揮下列所有效果。提高拍組招式的威力。回復自己的ＨＰ，約為自己最大ＨＰ的３０％。",
        "power": [
          {
            "scope": "sync",
            "value": 2,
            "cond": {
              "k": "hasUse",
              "moveId": 18500
            }
          }
        ],
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "spendUse",
                "moveId": 18500,
                "effects": [
                  {
                    "op": "healMaxHp",
                    "percent": 30
                  }
                ]
              }
            ]
          }
        ],
        "notes": "官方效果資料 99053401：扣文柚果的次數、拍組招式威力 3 倍（和其他威力加成相加，+200%）、回復 HP 都以文柚果剩餘次數 1 以上為條件，用完後三者都不發動。"
      },
      {
        "id": 99053501,
        "name": "故鄉的蘋果的回憶",
        "desc": "首次使出拍組招式時，會讓對手全體拍組陷入特殊招式爆擊狀態。首次使出拍組招式時，會將場地變成青草場地。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "break",
                "who": "opps",
                "cat": "spec"
              },
              {
                "op": "terrain",
                "type": "grass",
                "ex": false
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：17099001 首次拍組招式後賦予特殊爆擊Ｇ、19053101 首次拍組招式後變成青草場地。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1035790000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1035790001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1035790002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1035790003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1035790004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1035790005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1035790006,
        "x": 0, "y": 2, "z": -2,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1035790007,
        "x": 0, "y": 3, "z": -3,
        "name": "山川草木的神招之糖漿炸彈：威力+50",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 128200,
        "value": 50
      },
      {
        "cell": 1035790008,
        "x": 0, "y": 4, "z": -4,
        "name": "糖漿炸彈・神魂：首次招式後招式次數回復１",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 6256,
        "effect": {
          "id": 16021201,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6256,
              "firstMoveUse": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 6256,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1035790009,
        "x": 0, "y": 5, "z": -5,
        "name": "首次拍組招式後計數加速３＆場地變成帕底亞鬥陣（特殊）",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 19074801,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -3
                },
                {
                  "op": "circle",
                  "key": "paldea_spec",
                  "name": "帕底亞鬥陣（特殊）",
                  "cat": "spec",
                  "tag": "帕底亞"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少３次。首次使出拍組招式時，會讓我方場地變成帕底亞鬥陣（特殊）。"
      },
      {
        "cell": 1035790010,
        "x": 1, "y": 1, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1035790011,
        "x": 2, "y": 0, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1035790012,
        "x": 3, "y": -1, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1035790013,
        "x": 2, "y": 1, "z": -3,
        "name": "能量球・聖命：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6255,
        "value": 4
      },
      {
        "cell": 1035790014,
        "x": 3, "y": 0, "z": -3,
        "name": "特攻下降無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1035790015,
        "x": 2, "y": 2, "z": -4,
        "name": "青草場地時招式計量槽加速２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011602,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為青草場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1035790016,
        "x": 3, "y": 1, "z": -4,
        "name": "能量球・聖命：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6255,
        "value": 4
      },
      {
        "cell": 1035790017,
        "x": 3, "y": 2, "z": -5,
        "name": "青草場地時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17048901,
          "notes": "每次行動後回復自己的 HP：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1035790018,
        "x": 1, "y": 3, "z": -4,
        "name": "青草場地時寶可夢／拍組招式↑３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13087203,
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.3,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ],
          "notes": "等級 3 → +30%（官方效果資料 13087203，招式和拍組招式相同）。"
        },
        "encoded": true,
        "desc": "當場地為青草場地時，會提高自己的招式和拍組招式的威力。"
      },
      {
        "cell": 1035790019,
        "x": 2, "y": 3, "z": -5,
        "name": "青草場地時間延長５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19027405,
          "extends": [
            {
              "field": "terrain",
              "key": "grass",
              "sec": 50
            }
          ]
        },
        "encoded": true,
        "desc": "場地變成青草場地的瞬間在場上時，會延長青草場地的持續時間。"
      },
      {
        "cell": 1035790020,
        "x": -2, "y": 0, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1035790021,
        "x": -1, "y": -1, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1035790022,
        "x": -2, "y": -1, "z": 3,
        "name": "糖漿炸彈・神魂：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6256,
        "value": 3
      },
      {
        "cell": 1035790023,
        "x": -1, "y": -2, "z": 3,
        "name": "糖漿炸彈・神魂：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6256,
        "value": 3
      },
      {
        "cell": 1035790024,
        "x": -1, "y": -3, "z": 4,
        "name": "糖漿炸彈・神魂：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6256,
        "value": 3
      },
      {
        "cell": 1035790025,
        "x": -3, "y": 0, "z": 3,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1035790026,
        "x": -3, "y": -1, "z": 4,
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
        "cell": 1035790027,
        "x": -2, "y": -2, "z": 4,
        "name": "糖漿炸彈・神魂：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6256,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6256,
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
        "cell": 1035790028,
        "x": -3, "y": -2, "z": 5,
        "name": "哇咧有夠開心！：招式後賦予特殊增強(２)９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 13579,
        "effect": {
          "id": 17066409,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13579,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1035790029,
        "x": -2, "y": -3, "z": 5,
        "name": "哇咧有夠開心！：訓練家出招後賦予拍組招式增強(５)９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 13579,
        "effect": {
          "id": 17097309,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13579,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "sync",
                  "n": 5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的下次拍組招式威力增強５階段。"
      },
      {
        "cell": 1035790030,
        "x": 2, "y": -2, "z": 0,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1035790031,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1035790032,
        "x": 2, "y": -3, "z": 1,
        "name": "能量球・聖命：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6255,
        "value": 4
      },
      {
        "cell": 1035790033,
        "x": 1, "y": -3, "z": 2,
        "name": "能量球・聖命：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6255,
        "value": 4
      },
      {
        "cell": 1035790034,
        "x": 1, "y": -4, "z": 3,
        "name": "能量球・聖命：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6255,
        "value": 4
      },
      {
        "cell": 1035790035,
        "x": 3, "y": -3, "z": 0,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1035790036,
        "x": 3, "y": -4, "z": 1,
        "name": "攻擊時賦予拍組招式增強(１)９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17075209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "sync",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的下次拍組招式威力增強１階段。"
      },
      {
        "cell": 1035790037,
        "x": 2, "y": -4, "z": 2,
        "name": "能量球・聖命：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6255,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6255,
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
        "cell": 1035790038,
        "x": 3, "y": -5, "z": 2,
        "name": "依特攻升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014401,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [
                0,
                0.17,
                0.33,
                0.5,
                0.67,
                0.84,
                1
              ]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16014401），特攻 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1035790039,
        "x": 2, "y": -5, "z": 3,
        "name": "攻擊時命中率下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18049109,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。"
      },
      {
        "cell": 1035790040,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1035790041,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1035790042,
        "x": -3, "y": 2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1035790043,
        "x": -3, "y": 3, "z": 0,
        "name": "灼傷無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ]
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1035790044,
        "x": -2, "y": 3, "z": -1,
        "name": "糖漿炸彈・神魂：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6256,
        "value": 3
      },
      {
        "cell": 1035790045,
        "x": -3, "y": 4, "z": -1,
        "name": "糖漿炸彈・神魂：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6256,
        "value": 3
      },
      {
        "cell": 1035790046,
        "x": -2, "y": 4, "z": -2,
        "name": "能量球・聖命：攻擊時賦予混亂４",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6255,
        "effect": {
          "id": 17047404,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 6255,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1035790047,
        "x": -3, "y": 5, "z": -2,
        "name": "青草場地時攻擊招式威力↓２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13021402,
          "notes": "減輕受到招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1035790048,
        "x": -1, "y": 4, "z": -3,
        "name": "隊伍使出拍組招式後賦予特殊增強(２)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17092909,
          "triggers": [
            {
              "on": "teamSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "我方隊伍使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1035790049,
        "x": -2, "y": 5, "z": -3,
        "name": "糖漿炸彈・神魂：威力+250",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 6256,
        "value": 250
      },
      {
        "cell": 1035790050,
        "x": 3, "y": -2, "z": -1,
        "name": "山川草木的神招之糖漿炸彈：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 128200,
        "value": 25
      },
      {
        "cell": 1035790051,
        "x": -3, "y": 1, "z": 2,
        "name": "山川草木的神招之糖漿炸彈：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 128200,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 18041609,
        "name": "攻擊時能力下降９",
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": -1
              }
            ]
          }
        ],
        "notes": "專用潛能餅乾（itemId 540000000709，PotentialLot 812006）。「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。",
        "key": "arcLucky18041609"
      },
      {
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
        "notes": "塔專用潛能餅乾（itemId 542000000113，PotentialLot 707028，三選一之一）。",
        "key": "arcLucky12020109"
      },
      {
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
        "notes": "塔專用潛能餅乾（itemId 542000000113，PotentialLot 707028，三選一之一）。",
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "沒有模擬的部分：受到的傷害減輕、挺住狀態、行動後回復 HP；石盤保留了這些格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
