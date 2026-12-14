/* 山葵＆超甲狂犀 — 來源：brybry 遊戲資料表（trainerId 10315000000，初登場 v2.69.0） */
(function (root) {
  const PAIR = {
    "id": "10315000000",
    "releaseDate": "2026-06-16",
    "name": "山葵＆超甲狂犀",
    "short": "山葵",
    "mon": "超甲狂犀",
    "type": "ground",
    "weak": "water",
    "role": "tech",
    "exRole": "strikeP",
    "rarity": 5,
    "category": "pokefairEx",
    "tags": [
      "地面",
      "神奧",
      "雙馬尾",
      "不可思議的力量"
    ],
    "themeSkills": [
      {
        "tag": "地面",
        "hp": 24,
        "atk": 24,
        "type": "ground"
      },
      {
        "tag": "神奧",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "雙馬尾",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "不可思議的力量",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        98,
        180,
        258,
        566,
        634,
        702,
        906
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
        12,
        38,
        62,
        161,
        181,
        201,
        261
      ],
      "spa": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "spd": [
        10,
        34,
        55,
        143,
        163,
        183,
        243
      ],
      "spe": [
        8,
        45,
        81,
        224,
        252,
        280,
        364
      ]
    },
    "moves": [
      {
        "id": 89,
        "name": "地震",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "ground",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 8209,
        "name": "神奧的熱情",
        "desc": "提高我方全體拍組的下次物理招式威力增強１階段。讓我方場地變成神奧鬥陣（物理）。神奧鬥陣（物理）將會發揮下列所有效果。提高我方全體拍組的物理招式和物理拍組招式威力１０％。減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害５％。當我方場地中擁有神奧標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "move",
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
            "cat": "phys",
            "who": "allies"
          },
          {
            "op": "circle",
            "key": "sinnoh_phys",
            "name": "神奧鬥陣（物理）",
            "cat": "phys",
            "tag": "神奧"
          }
        ]
      },
      {
        "id": 6204,
        "name": "碎土之直衝鑽",
        "desc": "【開放條件】自己的下次物理招式威力增強處於提高狀態時【封印條件】自己的下次物理招式威力增強未處於提高狀態時攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。提高自己的下次拍組招式威力增強５階段。首次使出此招式攻擊成功時，將會發揮下列所有效果。讓對手陷入物理招式爆擊狀態。自己發動拍組招式所需的行動數會減少２次。提高自己的下次物理招式威力增強，提高的階段數為使出此招式時所消耗的量的２倍。",
        "group": "buddy",
        "type": "ground",
        "cat": "phys",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "opp1",
        "alwaysCrit": true,
        "onUse": [
          {
            "op": "upNext",
            "n": 5,
            "cat": "sync",
            "who": "self"
          }
        ],
        "requires": {
          "k": "physBoost"
        },
        "requiresLabel": "自己要有下次物理招式威力增強",
        "onFirstHit": [
          {
            "op": "break",
            "who": "hitTargets",
            "cat": "phys"
          },
          {
            "op": "syncCd",
            "n": -2
          },
          {
            "op": "upNext",
            "mul": 2,
            "cat": "phys",
            "who": "self",
            "scale": "spentBoost",
            "cap": 5,
            "sign": 1
          }
        ]
      },
      {
        "id": 13150,
        "name": "如何？你說呢？",
        "desc": "提高自己的擊中要害率３階段。讓自己變成下次效果絕佳威力提升狀態。提高自己的下次物理招式威力增強２階段。提高自己的下次拍組招式威力增強５階段。",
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
            "stat": "crit",
            "n": 3,
            "chance": 1
          },
          {
            "op": "seNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 2,
            "cat": "phys",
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
    "sync": {
      "id": 121800,
      "name": "用千里眼看到了之直衝鑽",
      "desc": "自己的攻擊提高得越多，威力就越大。",
      "group": "sync",
      "type": "ground",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "atk"
    },
    "max": null,
    "passives": [
      {
        "id": 29030401,
        "name": "神奧的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有神奧標籤的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
        "teamOnce": "sinnohRush",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "perTag": "神奧",
                "perTagN": -1,
                "cap": 3
              }
            ]
          }
        ]
      },
      {
        "id": 99042401,
        "name": "難道是突然害怕啦？",
        "desc": "首次上場時，將會發揮下列所有效果。讓我方場地變成神奧鬥陣（物理）。提高自己的攻擊６階段。提高自己的下次物理招式威力增強２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "circle",
                "key": "sinnoh_phys",
                "name": "神奧鬥陣（物理）",
                "cat": "phys",
                "tag": "神奧"
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 6
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 99042501,
        "name": "來玩捉迷藏吧！",
        "desc": "當同步招式的使用次數為０且使出同步招式外的招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。當同步招式的使用次數為０且使出同步招式外的招式攻擊成功時，會提高我方全體拍組的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "group": "move",
            "if": {
              "k": "usesLeft",
              "moveId": 6204,
              "n": 0
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              }
            ]
          }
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
    "saPassive": {
      "id": 32022401,
      "name": "自由奔放的千里眼",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。首次使出拍組招式時，會將領域變成大地領域。（大地領域會提高地面屬性的攻擊的威力。）領域變成大地領域的瞬間在場上時，會延長大地領域的持續時間。",
      "triggers": [
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "syncCd",
              "n": -1
            },
            {
              "op": "zone",
              "type": "ground",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "ground",
          "sec": 30
        }
      ]
    },
    "grid": [
      {
        "cell": 1031500000,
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
        "cell": 1031500001,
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
        "cell": 1031500002,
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
        "cell": 1031500003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1031500004,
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
        "cell": 1031500005,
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
        "cell": 1031500006,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "毒屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到毒屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1031500007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "神奧鬥陣（物理）時間延長３",
        "effect": {
          "extends": [
            {
              "field": "circle",
              "key": "sinnoh_phys",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成神奧鬥陣（物理）的瞬間在場上時，會延長神奧鬥陣（物理）的持續時間。"
      },
      {
        "cell": 1031500008,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "自身引發神奧鬥陣（物理）時計數加速１",
        "effect": {
          "triggers": [
            {
              "on": "selfSetCircle",
              "if": {
                "k": "setField",
                "key": "sinnoh_phys"
              },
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
        "desc": "當自己將我方場地變成神奧鬥陣（物理）時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1031500009,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "電屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到電屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1031500010,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "攻擊時賦予物理增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1031500011,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次使出拍組招式時威力２倍",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 1,
              "cond": "firstUse"
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓拍組招式的威力變成２倍。"
      },
      {
        "cell": 1031500012,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1031500013,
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
        "cell": 1031500014,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1031500015,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1031500016,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 89,
        "value": 3,
        "name": "地震：威力+3"
      },
      {
        "cell": 1031500017,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 89,
        "value": 3,
        "name": "地震：威力+3"
      },
      {
        "cell": 1031500018,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 89,
        "value": 3,
        "name": "地震：威力+3"
      },
      {
        "cell": 1031500019,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 89,
        "kind": "passive",
        "name": "地震：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 89,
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
        "cell": 1031500020,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊提升時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "atk"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當自己的攻擊提高時，會提高招式的威力。"
      },
      {
        "cell": 1031500021,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "moveId": 89,
        "kind": "passive",
        "name": "地震：效果絕佳時威力提升５",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "superEffective",
              "moveId": 89
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1031500022,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "moveId": 89,
        "kind": "passive",
        "name": "地震：攻擊時能力下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 89,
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
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1031500023,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1031500024,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1031500025,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6204,
        "value": 2,
        "name": "碎土之直衝鑽：威力+2"
      },
      {
        "cell": 1031500026,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6204,
        "value": 2,
        "name": "碎土之直衝鑽：威力+2"
      },
      {
        "cell": 1031500027,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6204,
        "value": 2,
        "name": "碎土之直衝鑽：威力+2"
      },
      {
        "cell": 1031500028,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1031500029,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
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
        "cell": 1031500030,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時物理招式增強１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1031500031,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時防禦下降Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "def",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的防禦２階段。"
      },
      {
        "cell": 1031500032,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1031500033,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1031500034,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6204,
        "value": 2,
        "name": "碎土之直衝鑽：威力+2"
      },
      {
        "cell": 1031500035,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6204,
        "value": 2,
        "name": "碎土之直衝鑽：威力+2"
      },
      {
        "cell": 1031500036,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 6204,
        "kind": "passive",
        "name": "碎土之直衝鑽：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6204,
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
        "cell": 1031500037,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "moveId": 13150,
        "kind": "passive",
        "name": "如何？你說呢？：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13150,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13150,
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
        "cell": 1031500038,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後計數加速１",
        "effect": {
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
        "cell": 1031500039,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "moveId": 8209,
        "kind": "passive",
        "name": "神奧的熱情：招式後附帶回復９",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1031500040,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "擊中要害無效",
        "effect": {
          "notes": "對手攻擊不會擊中要害：引擎不計我方受到的傷害。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1031500041,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1031500042,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "麻痺無效",
        "effect": {
          "immune": [
            "paralysis"
          ]
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1031500043,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1031500044,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1031500045,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 89,
        "value": 3,
        "name": "地震：威力+3"
      },
      {
        "cell": 1031500046,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 89,
        "value": 3,
        "name": "地震：威力+3"
      },
      {
        "cell": 1031500047,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "moveId": 8209,
        "kind": "passive",
        "name": "神奧的熱情：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 8209,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8209,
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
        "cell": 1031500048,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時賦予混亂４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1031500049,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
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
        "cell": 1031500050,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1031500051,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次攻擊時下次效果絕佳威力↑",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "desc": "首次使出招式攻擊成功時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1031500052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 121800,
        "value": 25,
        "name": "用千里眼看到了之直衝鑽：威力+25"
      },
      {
        "cell": 1031500053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 121800,
        "value": 25,
        "name": "用千里眼看到了之直衝鑽：威力+25"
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
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "key": "arcLucky16010305"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 5,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17085605"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
