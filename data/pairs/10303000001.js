/* 波琵＆鐵轍跡 — 來源：brybry 2.75 遊戲資料表（trainerId 10303000001，初登場 v2.68.0） */
(function (root) {
  const PAIR = {
    "id": "10303000001",
    "releaseDate": "2026-05-03",
    "name": "波琵＆鐵轍跡",
    "short": "波琵",
    "mon": "鐵轍跡",
    "type": "steel",
    "weak": "fire",
    "role": "field",
    "rarity": 5,
    "exRole": "support",
    "tags": [
      "鋼",
      "帕底亞",
      "四天王",
      "大小姐",
      "我行我素"
    ],
    "themeSkills": [
      {
        "tag": "鋼",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "帕底亞",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "四天王",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "大小姐",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "我行我素",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        100,
        175,
        247,
        522,
        582,
        642,
        822
      ],
      "atk": [
        19,
        68,
        113,
        300,
        340,
        380,
        500
      ],
      "def": [
        20,
        44,
        65,
        153,
        173,
        193,
        253
      ],
      "spa": [
        15,
        65,
        113,
        300,
        340,
        380,
        500
      ],
      "spd": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spe": [
        14,
        58,
        100,
        265,
        301,
        337,
        445
      ]
    },
    "moves": [
      {
        "id": 796,
        "name": "鐵蹄光線",
        "desc": "受到自己最大ＨＰ的５０％的傷害。在攻擊失敗時，也會受到傷害。",
        "group": "move",
        "type": "steel",
        "cat": "spec",
        "power": 199,
        "acc": 95,
        "gauge": 4,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 19170,
        "name": "驅勁能量",
        "desc": "分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "self"
          }
        ]
      },
      {
        "id": 6212,
        "name": "轉轉之鐵頭",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】自己的攻擊未處於提高狀態時降低對手的防禦和特防２階段。有５０％的機率會讓對手陷入畏縮狀態。即使對象為複數，招式的威力與追加效果的成功率也不會降低。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "group": "buddy",
        "type": "steel",
        "cat": "phys",
        "power": 250,
        "acc": 100,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "noSpread": true,
        "onUse": [
          {
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "allies"
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "allies"
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.5
          }
        ],
        "requiresRaisedStat": "atk"
      },
      {
        "id": 13038,
        "name": "哎呀呀～！！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高我方的下次特殊招式威力增強３階段。提高我方的下次拍組招式威力增強５階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "ally1",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "upNext",
            "n": 3,
            "cat": "spec",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "n": 5,
            "cat": "sync",
            "who": "allyTarget"
          }
        ]
      }
    ],
    "sync": {
      "id": 127200,
      "name": "來自未來的硬梆梆之鋼之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "steel",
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
        "id": 25010601,
        "name": "未來的轍跡",
        "desc": "當自己使出「驅勁能量」或我方使場地變成電氣場地時，將會發揮下列所有效果。讓發動拍組招式所需的行動數減少１次。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "moveId": 19170,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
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
          },
          {
            "on": "teamSetTerrain",
            "if": {
              "k": "setField",
              "key": "electric"
            },
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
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
        "id": 99044801,
        "name": "比較硬梆梆的一邊才會贏！",
        "desc": "在訓練家首次使出招式時，將會發揮下列所有效果。將領域變成ＥＸ鋼鐵領域。（ＥＸ鋼鐵領域會提高鋼屬性的攻擊的威力。）提高自己的攻擊和特攻４階段。提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "firstForTrigger": true,
            "do": [
              {
                "op": "zone",
                "type": "steel",
                "ex": true
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 4
              },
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
              }
            ]
          }
        ]
      },
      {
        "id": 13070101,
        "name": "反衝傷害無效９",
        "desc": "當使出的招式有反衝效果時，不會受到反衝對自己所造成的傷害。",
        "notes": "鐵蹄光線因本被動免除反衝傷害，所以該招式沒有寫 loseMaxHp。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1030300100,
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
        "cell": 1030300101,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1030300102,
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
        "cell": 1030300103,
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
        "cell": 1030300104,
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
        "cell": 1030300105,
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
        "cell": 1030300106,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1030300107,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "passive",
        "name": "攻擊下降無效",
        "effect": {
          "statImmune": [
            "atk"
          ]
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1030300108,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1030300109,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6212,
        "value": 3,
        "name": "轉轉之鐵頭：威力+3"
      },
      {
        "cell": 1030300110,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1030300111,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 6212,
        "kind": "passive",
        "name": "轉轉之鐵頭：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6212,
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
        "cell": 1030300112,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6212,
        "value": 3,
        "name": "轉轉之鐵頭：威力+3"
      },
      {
        "cell": 1030300113,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手特防↓時拍組招式↑９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetStatDown",
                "stat": "spd"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手的特防降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1030300114,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時攻擊特攻提升２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2,
                  "chance": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊和特攻２階段。"
      },
      {
        "cell": 1030300115,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1030300116,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1030300117,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1030300118,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 796,
        "value": 5,
        "name": "鐵蹄光線：命中率+5"
      },
      {
        "cell": 1030300119,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 796,
        "value": 2,
        "name": "鐵蹄光線：威力+2"
      },
      {
        "cell": 1030300120,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 796,
        "value": 2,
        "name": "鐵蹄光線：威力+2"
      },
      {
        "cell": 1030300121,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 796,
        "value": 2,
        "name": "鐵蹄光線：威力+2"
      },
      {
        "cell": 1030300122,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 796,
        "kind": "passive",
        "name": "鐵蹄光線：攻擊時賦予混亂９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 796,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1030300123,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鋼鐵領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為鋼鐵領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1030300124,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "moveId": 796,
        "kind": "passive",
        "name": "鐵蹄光線：攻擊時攻擊特攻下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 796,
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
        "cell": 1030300125,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "鋼鐵領域時攻擊時下次不消耗計量槽９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ],
              "if": {
                "k": "zone",
                "type": "steel"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為鋼鐵領域且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1030300126,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1030300127,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1030300128,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1030300129,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "沙暴無效",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1030300130,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6212,
        "value": 3,
        "name": "轉轉之鐵頭：威力+3"
      },
      {
        "cell": 1030300131,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6212,
        "value": 3,
        "name": "轉轉之鐵頭：威力+3"
      },
      {
        "cell": 1030300132,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6212,
        "value": 3,
        "name": "轉轉之鐵頭：威力+3"
      },
      {
        "cell": 1030300133,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 19170,
        "kind": "passive",
        "name": "驅勁能量：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19170,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19170,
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
        "cell": 1030300134,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鋼鐵領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "steel"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為鋼鐵領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1030300135,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "鋼鐵領域時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "steel",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成鋼鐵領域的瞬間在場上時，會延長鋼鐵領域的持續時間。"
      },
      {
        "cell": 1030300136,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "擊中要害無效",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1030300137,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1030300138,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 2,
        "z": 1,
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
        "cell": 1030300139,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1030300140,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 796,
        "value": 2,
        "name": "鐵蹄光線：威力+2"
      },
      {
        "cell": 1030300141,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 796,
        "value": 2,
        "name": "鐵蹄光線：威力+2"
      },
      {
        "cell": 1030300142,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 796,
        "kind": "passive",
        "name": "鐵蹄光線：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 796,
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
        "cell": 1030300143,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "moveId": 13038,
        "kind": "passive",
        "name": "哎呀呀～！！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13038,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13038,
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
        "cell": 1030300144,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1030300145,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "moveId": 13038,
        "kind": "passive",
        "name": "哎呀呀～！！：我方中招後賦予特殊增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13038,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1030300146,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 127200,
        "value": 25,
        "name": "來自未來的硬梆梆之鋼之光線：威力+25"
      },
      {
        "cell": 1030300147,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 127200,
        "value": 25,
        "name": "來自未來的硬梆梆之鋼之光線：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "key": "arcLucky12012502"
      },
      {
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "key": "arcLucky16030702"
      }
    ],
    "notes": [
      "道館模擬使用預設招式時間。"
    ],
    "category": "variety"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
