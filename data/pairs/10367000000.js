/* 蓋伊＆大竺葵 — 來源：brybry 2.75 遊戲資料表（trainerId 10367000000，初登場 v2.71.0） */
(function (root) {
  const PAIR = {
    "id": "10367000000",
    "releaseDate": "2026-08-16",
    "name": "蓋伊＆大竺葵",
    "short": "蓋伊",
    "mon": "大竺葵",
    "type": "grass",
    "weak": "poison",
    "role": "strikeS",
    "rarity": 5,
    "exRole": "tech",
    "tags": [
      "草",
      "卡洛斯",
      "勁敵",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "atk": 30,
        "type": "grass"
      },
      {
        "tag": "卡洛斯",
        "atk": 8
      },
      {
        "tag": "勁敵",
        "atk": 8
      },
      {
        "tag": "鬥志昂揚",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        108,
        183,
        255,
        541,
        601,
        661,
        841
      ],
      "atk": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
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
        20,
        78,
        132,
        352,
        400,
        448,
        592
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
        8,
        51,
        90,
        255,
        291,
        327,
        435
      ]
    },
    "moves": [
      {
        "id": 6216,
        "name": "飛葉風暴・爛漫",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】無降低對手的特防２階段。即使對象為複數，招式的威力也不會降低。當我方場地為減輕物理傷害狀態時，還會再降低對手的攻擊１階段。當我方場地為減輕特殊傷害狀態時，還會再降低對手的特攻１階段。",
        "group": "buddy",
        "type": "grass",
        "cat": "spec",
        "power": 150,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1,
            "if": "physDR"
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1,
            "if": "specDR"
          }
        ],
        "opensOnceStatRaised": "spa"
      },
      {
        "id": 8216,
        "name": "卡洛斯的分析",
        "desc": "提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成卡洛斯鬥陣（特殊）。卡洛斯鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有卡洛斯標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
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
            "key": "kalos_spec",
            "name": "卡洛斯鬥陣（特殊）",
            "cat": "spec",
            "tag": "卡洛斯"
          }
        ]
      },
      {
        "id": 6217,
        "name": "日光束・四式",
        "desc": "【開放條件】我方場地變成任一卡洛斯鬥陣時【封印條件】我方場地的所有卡洛斯鬥陣都被解除時變成等待攻擊狀態。再次使用此招式時，將會解除等待攻擊狀態並且攻擊對手。在等待攻擊狀態時，無法做出其他行動。當天氣為日照強烈或大竺葵已經變成超級大竺葵時，會跳過等待攻擊狀態直接使出攻擊。即使對象為複數，招式的威力也不會降低。當我方場地為減輕物理傷害狀態時，威力會變成１．５倍。當我方場地為減輕特殊傷害狀態時，威力會變成１．５倍。（當我方場地為減輕物理傷害狀態和減輕特殊傷害狀態時，威力會變成２倍。）",
        "group": "buddy",
        "type": "grass",
        "cat": "spec",
        "power": 150,
        "acc": 100,
        "gauge": 2,
        "uses": 3,
        "target": "oppAll",
        "noSpread": true,
        "requires": {
          "k": "or",
          "of": [
            {
              "k": "circle",
              "key": "kalos_phys"
            },
            {
              "k": "circle",
              "key": "kalos_spec"
            },
            {
              "k": "circle",
              "key": "kalos_def"
            }
          ]
        },
        "requiresLabel": "我方場地變成任一卡洛斯鬥陣時",
        "chargeUnless": {
          "k": "or",
          "of": [
            "sunny",
            "mega"
          ]
        },
        "notes": "「當天氣為日照強烈或大竺葵已經變成超級大竺葵時，會跳過等待攻擊狀態直接使出攻擊」：chargeUnless 是日照強烈或超級進化後。",
        "powerIf": [
          {
            "cond": {
              "k": "and",
              "of": [
                "physDR",
                {
                  "k": "not",
                  "of": "specDR"
                }
              ]
            },
            "mult": 1.5,
            "label": "我方場地減輕物理傷害"
          },
          {
            "cond": {
              "k": "and",
              "of": [
                "specDR",
                {
                  "k": "not",
                  "of": "physDR"
                }
              ]
            },
            "mult": 1.5,
            "label": "我方場地減輕特殊傷害"
          },
          {
            "cond": {
              "k": "and",
              "of": [
                "physDR",
                "specDR"
              ]
            },
            "mult": 2,
            "label": "我方場地減輕物理＆特殊傷害"
          }
        ]
      },
      {
        "id": 13670,
        "name": "相信夥伴！",
        "desc": "提高自己的特攻６階段。提高自己的擊中要害率３階段。讓我方場地變成卡洛斯鬥陣（特殊）。卡洛斯鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有卡洛斯標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyField",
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
            "op": "circle",
            "key": "kalos_spec",
            "name": "卡洛斯鬥陣（特殊）",
            "cat": "spec",
            "tag": "卡洛斯"
          }
        ]
      }
    ],
    "sync": {
      "id": 65300,
      "name": "幫助人和寶可夢之日光束",
      "desc": "變成超級大竺葵直到對戰結束。",
      "group": "sync",
      "type": "grass",
      "cat": "spec",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 29030601,
        "name": "卡洛斯的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有卡洛斯標籤的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
        "teamOnce": "kalosRush",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "perTag": "卡洛斯",
                "perTagN": -1,
                "cap": 3
              }
            ]
          }
        ]
      },
      {
        "id": 99045301,
        "name": "為密阿雷市著想的心",
        "desc": "我方隊伍使出拍組招式後，會減少自己的「卡洛斯的分析」的使用次數１次並發揮下列所有效果。讓我方場地變成卡洛斯鬥陣（特殊）。提高自己的下次特殊招式威力增強２階段。提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "spendUse",
                "moveId": 8216,
                "effects": [
                  {
                    "op": "circle",
                    "key": "kalos_spec",
                    "name": "卡洛斯鬥陣（特殊）",
                    "cat": "spec",
                    "tag": "卡洛斯"
                  },
                  {
                    "op": "upNext",
                    "n": 2,
                    "cat": "spec",
                    "who": "self"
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
          }
        ]
      },
      {
        "id": 99045401,
        "name": "互助精神",
        "desc": "當自己將我方場地變成卡洛斯鬥陣（特殊）時，會讓我方場地變成減輕物理傷害狀態和減輕特殊傷害狀態。",
        "triggers": [
          {
            "on": "selfSetCircle",
            "if": {
              "k": "setField",
              "key": "kalos_spec"
            },
            "do": [
              {
                "op": "reductionField",
                "cat": "phys"
              },
              {
                "op": "reductionField",
                "cat": "spec"
              }
            ]
          }
        ]
      },
      {
        "id": 12012605,
        "name": "場地減輕物理或特殊傷害時計量槽加速５",
        "desc": "當我方場地為減輕物理傷害狀態或減輕特殊傷害狀態時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 5,
            "cond": {
              "k": "or",
              "of": [
                "physDR",
                "specDR"
              ]
            }
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32022801,
      "name": "４朵花的光芒",
      "desc": "首次使出招式攻擊成功時，會將場地變成青草場地。首次使出拍組招式時，會將場地變成青草場地。場地變成青草場地的瞬間在場上時，會延長青草場地的持續時間。",
      "triggers": [
        {
          "on": "afterAttackHit",
          "first": true,
          "do": [
            {
              "op": "terrain",
              "type": "grass",
              "ex": false
            }
          ]
        },
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "terrain",
              "type": "grass",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "terrain",
          "key": "grass",
          "sec": 30
        }
      ]
    },
    "grid": [
      {
        "cell": 1036700000,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1036700001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1036700002,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1036700003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1036700004,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1036700005,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1036700006,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次拍組招式後特殊增強１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1036700007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "moveId": 13670,
        "kind": "passive",
        "name": "相信夥伴！：首次招式後計數加速２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13670,
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                }
              ],
              "first": true
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1036700008,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "卡洛斯鬥陣（特殊）時間延長５",
        "effect": {
          "extends": [
            {
              "field": "circle",
              "key": "kalos_spec",
              "sec": 50
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成卡洛斯鬥陣（特殊）的瞬間在場上時，會延長卡洛斯鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1036700009,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "訓練家出招後場地招式計量槽加速９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1036700010,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "moveId": 6217,
        "kind": "passive",
        "name": "日光束・四式：攻擊時賦予畏縮９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 6217,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1036700011,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次卡洛斯的分析次數為０時招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 8216,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8216,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當「卡洛斯的分析」的使用次數首次變成０時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1036700012,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 2,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 65300,
        "value": 30,
        "name": "幫助人和寶可夢之日光束：威力+30"
      },
      {
        "cell": 1036700013,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 65300,
        "value": 30,
        "name": "幫助人和寶可夢之日光束：威力+30"
      },
      {
        "cell": 1036700014,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 0,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 65300,
        "value": 30,
        "name": "幫助人和寶可夢之日光束：威力+30"
      },
      {
        "cell": 1036700015,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1036700016,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1036700017,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1036700018,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1036700019,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6216,
        "value": 2,
        "name": "飛葉風暴・爛漫：威力+2"
      },
      {
        "cell": 1036700020,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6216,
        "value": 2,
        "name": "飛葉風暴・爛漫：威力+2"
      },
      {
        "cell": 1036700021,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6216,
        "value": 2,
        "name": "飛葉風暴・爛漫：威力+2"
      },
      {
        "cell": 1036700022,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 6216,
        "kind": "passive",
        "name": "飛葉風暴・爛漫：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6216,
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
        "cell": 1036700023,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1036700024,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時攻擊特攻下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1,
                  "chance": 1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1036700025,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "特攻提升時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "spa"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當自己的特攻提高時，會提高招式的威力。"
      },
      {
        "cell": 1036700026,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1036700027,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "passive",
        "name": "特攻下降無效",
        "effect": {
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1036700028,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1036700029,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1036700030,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6217,
        "value": 2,
        "name": "日光束・四式：威力+2"
      },
      {
        "cell": 1036700031,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6217,
        "value": 2,
        "name": "日光束・四式：威力+2"
      },
      {
        "cell": 1036700032,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6217,
        "value": 2,
        "name": "日光束・四式：威力+2"
      },
      {
        "cell": 1036700033,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1036700034,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1036700035,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "無傷上場時挺住",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1036700036,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "隊伍使出拍組招式後賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "teamSync",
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
        "desc": "我方隊伍使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1036700037,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1036700038,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1036700039,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6217,
        "value": 2,
        "name": "日光束・四式：威力+2"
      },
      {
        "cell": 1036700040,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6217,
        "value": 2,
        "name": "日光束・四式：威力+2"
      },
      {
        "cell": 1036700041,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 6217,
        "kind": "passive",
        "name": "日光束・四式：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6217,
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
        "cell": 1036700042,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1036700043,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次危機時ＨＰ回復２",
        "effect": {
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      },
      {
        "cell": 1036700044,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "必中化",
        "effect": {
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1036700045,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式瞄準要害１",
        "effect": {
          "critStage": [
            {
              "scope": "sync",
              "n": 1
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式攻擊時，容易擊中要害。"
      },
      {
        "cell": 1036700046,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1036700047,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1036700048,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6216,
        "value": 2,
        "name": "飛葉風暴・爛漫：威力+2"
      },
      {
        "cell": 1036700049,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6216,
        "value": 2,
        "name": "飛葉風暴・爛漫：威力+2"
      },
      {
        "cell": 1036700050,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1036700051,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除妨害狀態",
        "effect": {
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1036700052,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "moveId": 13670,
        "kind": "passive",
        "name": "相信夥伴！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13670,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13670,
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
        "cell": 1036700053,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "減輕物理＆特殊傷害時間延長５",
        "effect": {
          "extends": [
            {
              "field": "physDR",
              "sec": 50
            },
            {
              "field": "specDR",
              "sec": 50
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成減輕物理傷害狀態的瞬間在場上時，會延長減輕物理傷害狀態的持續時間。我方場地變成減輕特殊傷害狀態的瞬間在場上時，會延長減輕特殊傷害狀態的持續時間。"
      },
      {
        "cell": 1036700054,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1036700055,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 65300,
        "value": 25,
        "name": "幫助人和寶可夢之日光束：威力+25"
      },
      {
        "cell": 1036700056,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 65300,
        "value": 25,
        "name": "幫助人和寶可夢之日光束：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010403,
        "name": "效果絕佳時威力提升３",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.3,
            "cond": "superEffective"
          }
        ],
        "key": "arcLucky13010403"
      },
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "arcLucky13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
      },
      {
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
        ],
        "key": "arcLucky17047302"
      }
    ],
    "megaScale": {
      "atk": 100,
      "def": 100,
      "spa": 120,
      "spd": 120,
      "spe": 100
    },
    "notes": [
      "道館模擬使用預設招式時間。"
    ],
    "category": "pokefairEx"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
