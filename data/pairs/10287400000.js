/* 小青（2026週年慶）＆太樂巴戈斯 — 來源：brybry 遊戲資料表（trainerId 10287400000，初登場 v2.66.0） */
(function (root) {
  const PAIR = {
    "id": "10287400000",
    "releaseDate": "2026-02-28",
    "name": "小青（2026週年慶）＆太樂巴戈斯",
    "short": "小青（2026週年慶）",
    "mon": "太樂巴戈斯",
    "type": "normal",
    "weak": "fighting",
    "role": "strikeS",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "support",
    "tags": [
      "一般",
      "帕底亞",
      "主角",
      "季節服裝",
      "我行我素"
    ],
    "themeSkills": [
      {
        "tag": "一般",
        "atk": 30,
        "type": "normal"
      },
      {
        "tag": "帕底亞",
        "atk": 8
      },
      {
        "tag": "主角",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "我行我素",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        110,
        188,
        263,
        549,
        613,
        677,
        869
      ],
      "atk": [
        13,
        52,
        88,
        231,
        263,
        295,
        391
      ],
      "def": [
        14,
        33,
        51,
        117,
        133,
        149,
        197
      ],
      "spa": [
        28,
        93,
        156,
        398,
        450,
        502,
        658
      ],
      "spd": [
        14,
        33,
        51,
        117,
        133,
        149,
        197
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
        "id": 906,
        "name": "晶光星群",
        "desc": "當自己為星晶形態時，招式效果會有下列變化。屬性會變為星晶屬性。威力為普通形態或太晶形態時的２倍。對象會變成對手全體拍組。",
        "group": "move",
        "type": "normal",
        "cat": "spec",
        "power": 150,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "teraOverride": {
          "type": "stellar",
          "target": "oppAll",
          "powerMultiplier": 2
        }
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "trainer",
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
        "id": 6184,
        "name": "極彩晶光星群",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無攻擊必定會命中。降低對手的一般屬性抵抗３階段。自己發動拍組招式所需的行動數會減少３次。當自己為星晶形態時，招式效果會有下列變化。屬性會變為星晶屬性。威力為普通形態或太晶形態時的２倍。對象會變成對手全體拍組。攻擊必定會命中。降低對手的星晶屬性抵抗３階段。",
        "group": "buddy",
        "type": "normal",
        "cat": "spec",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "opp1",
        "onHit": [
          {
            "op": "rebuff",
            "who": "hitTargets",
            "type": "normal",
            "n": -3
          },
          {
            "op": "syncCd",
            "n": -3
          }
        ],
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式",
        "teraOverride": {
          "type": "stellar",
          "target": "oppAll",
          "powerMultiplier": 2,
          "onHit": [
            {
              "op": "rebuff",
              "who": "hitTargets",
              "type": "stellar",
              "n": -3
            }
          ]
        }
      },
      {
        "id": 12874,
        "name": "像星星般閃耀吧！",
        "desc": "提高自己的下次特殊招式威力增強３階段。提高自己的下次拍組招式威力增強５階段。讓自己變成挺住狀態。當自己為星晶形態時，還會再發揮下列所有效果。提高自己的下次特殊招式威力增強２階段。提高自己的下次拍組招式威力增強５階段。",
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
          },
          {
            "op": "upNext",
            "n": 2,
            "cat": "spec",
            "who": "self",
            "if": {
              "k": "tera"
            }
          },
          {
            "op": "upNext",
            "n": 5,
            "cat": "sync",
            "who": "self",
            "if": {
              "k": "tera"
            }
          }
        ]
      }
    ],
    "sync": {
      "id": 201901,
      "name": "自古流傳的藍之圓盤之晶光星群",
      "desc": "變成星晶形態直到對戰結束。",
      "group": "sync",
      "type": "stellar",
      "cat": "spec",
      "power": 600,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 28041001,
        "name": "帕底亞的大謎團",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）在ＨＰ全滿時，會減輕受到招式或拍組招式攻擊時的傷害。",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "帕底亞",
            "cap": 0.5
          }
        ]
      },
      {
        "id": 99039901,
        "name": "戰鬥的準備",
        "desc": "首次上場時變成太晶形態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -2
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 3
              }
            ]
          },
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "tera"
              }
            ]
          },
          {
            "on": "onTera",
            "do": [
              {
                "op": "clearField",
                "fields": [
                  "weather",
                  "terrain"
                ]
              },
              {
                "op": "syncCd",
                "n": -3
              },
              {
                "op": "zone",
                "type": "normal",
                "ex": false
              }
            ]
          }
        ]
      },
      {
        "id": 15015306,
        "name": "首次上場時計數加速＆特攻６↑",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次上場時，會提高自己的特攻６階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 6
              }
            ]
          }
        ]
      },
      {
        "id": 99040101,
        "name": "太晶化的甲殼",
        "desc": "在自己的ＨＰ剩下一半以下時，會減少自己的「傷藥」的使用次數１次並發揮下列所有效果。回復自己的ＨＰ，約為自己最大ＨＰ的６０％。提高自己的下次特殊招式威力增強３階段。",
        "triggers": [
          {
            "on": "hpDrop",
            "if": {
              "k": "hpAtMost",
              "n": 50
            },
            "do": [
              {
                "op": "spendUse",
                "moveId": 19000,
                "effects": [
                  {
                    "op": "healMaxHp",
                    "percent": 60
                  },
                  {
                    "op": "upNext",
                    "n": 3,
                    "cat": "spec",
                    "who": "self"
                  }
                ]
              }
            ]
          }
        ],
        "notes": "「傷藥」還有使用次數時才發動，並扣掉 1 次。官方資料沒有「只發動一次」的標記（說明也沒寫「首次」），所以還有次數就每次都發動。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1028740000,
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
        "cell": 1028740001,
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
        "cell": 1028740002,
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
        "cell": 1028740003,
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
        "cell": 1028740004,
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
        "cell": 1028740005,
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
        "cell": 1028740006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "零之秘寶綻放的光芒",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "zone",
                  "type": "normal",
                  "ex": false
                }
              ]
            },
            {
              "on": "afterMove",
              "moveId": 4050,
              "firstMoveUse": true,
              "requireHit": true,
              "do": [
                {
                  "op": "zone",
                  "type": "normal",
                  "ex": false
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "zone",
              "key": "normal",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會將領域變成淨空領域。首次使出「晶光星群・虹玉」成功時，會將領域變成淨空領域。（淨空領域會提高一般屬性的攻擊的威力。）領域變成淨空領域的瞬間在場上時，會延長淨空領域的持續時間。"
      },
      {
        "cell": 1028740007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "拍組太晶化時攻擊時下次不消耗計量槽９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "tera",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當拍組太晶化且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1028740008,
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
        "cell": 1028740009,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1028740010,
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
        "cell": 1028740011,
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
        "cell": 1028740012,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 906,
        "value": 2,
        "name": "晶光星群：威力+2"
      },
      {
        "cell": 1028740013,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 906,
        "value": 2,
        "name": "晶光星群：威力+2"
      },
      {
        "cell": 1028740014,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 906,
        "value": 2,
        "name": "晶光星群：威力+2"
      },
      {
        "cell": 1028740015,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "淨空領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "normal"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為淨空領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1028740016,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028740017,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "moveId": 906,
        "kind": "passive",
        "name": "晶光星群：攻擊時特攻特防↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 906,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1,
                  "chance": 1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻和特防１階段。"
      },
      {
        "cell": 1028740018,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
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
        "cell": 1028740019,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1028740020,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1028740021,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1028740022,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1028740023,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6184,
        "value": 2,
        "name": "極彩晶光星群：威力+2"
      },
      {
        "cell": 1028740024,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6184,
        "value": 2,
        "name": "極彩晶光星群：威力+2"
      },
      {
        "cell": 1028740025,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6184,
        "value": 2,
        "name": "極彩晶光星群：威力+2"
      },
      {
        "cell": 1028740026,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 6184,
        "kind": "passive",
        "name": "極彩晶光星群：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6184,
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
        "cell": 1028740027,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "淨空領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為淨空領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1028740028,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "moveId": 6184,
        "kind": "passive",
        "name": "極彩晶光星群：招式後賦予特殊增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6184,
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1028740029,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 4050,
        "value": 100,
        "name": "晶光星群・虹玉：威力+100"
      },
      {
        "cell": 1028740030,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1028740031,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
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
        "cell": 1028740032,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1028740033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 906,
        "value": 2,
        "name": "晶光星群：威力+2"
      },
      {
        "cell": 1028740034,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6184,
        "value": 2,
        "name": "極彩晶光星群：威力+2"
      },
      {
        "cell": 1028740035,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4050,
        "value": 2,
        "name": "晶光星群・虹玉：威力+2"
      },
      {
        "cell": 1028740036,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -3,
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
        "cell": 1028740037,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後賦予特殊增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1028740038,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1028740039,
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
        "cell": 1028740040,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1028740041,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4050,
        "value": 2,
        "name": "晶光星群・虹玉：威力+2"
      },
      {
        "cell": 1028740042,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4050,
        "value": 2,
        "name": "晶光星群・虹玉：威力+2"
      },
      {
        "cell": 1028740043,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4050,
        "value": 2,
        "name": "晶光星群・虹玉：威力+2"
      },
      {
        "cell": 1028740044,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 4050,
        "kind": "passive",
        "name": "晶光星群・虹玉：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 4050,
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
        "cell": 1028740045,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1028740046,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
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
        "cell": 1028740047,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "淨空領域時威力↑Ｇ３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "who": "allies",
              "value": 0.3,
              "cond": {
                "k": "zone",
                "type": "normal"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為淨空領域時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1028740048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 201901,
        "value": 25,
        "name": "自古流傳的藍之圓盤之晶光星群：威力+25"
      },
      {
        "cell": 1028740049,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 201901,
        "value": 25,
        "name": "自古流傳的藍之圓盤之晶光星群：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "key": "arcLucky13010405"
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
                "n": 1,
                "chance": 1
              }
            ]
          }
        ],
        "key": "arcLucky12020109"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "首次拍組招式後套用星晶形態的招式。遊戲實測：第一次拍組招式命中時倒數還是 9、場上的場地圖示也還在；打完後跳出「拍組招式計數加速」和「歸零光輝」，倒數變成 6、原本的場地圖示消失。所以星晶形態的解除天氣與場地、減拍３次、淨空領域都在命中之後才生效（afterSync）；拍組招式本身一開始就用星晶形態那一招。"
    ],
    "teraMove": {
      "id": 4050,
      "name": "晶光星群・虹玉",
      "desc": "攻擊必定會命中。讓對手陷入畏縮狀態。首次使出此招式攻擊成功時，會讓對手陷入特殊招式爆擊狀態。即使對象為複數，招式的威力也不會降低。自己發動拍組招式所需的行動數會減少３次。",
      "group": "move",
      "type": "stellar",
      "cat": "spec",
      "power": 300,
      "acc": 0,
      "gauge": 2,
      "uses": 1,
      "target": "oppAll",
      "noSpread": true,
      "onHit": [
        {
          "op": "status",
          "who": "hitTargets",
          "kind": "flinch",
          "chance": 1
        },
        {
          "op": "syncCd",
          "n": -3
        }
      ],
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要變成星晶形態",
      "onFirstHit": [
        {
          "op": "break",
          "who": "hitTargets",
          "cat": "spec"
        }
      ]
    }
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
