/* 鬥子（冠軍）＆鐵斑葉 — 來源：brybry 遊戲資料表（trainerId 10004900000，初登場 v2.63.0） */
(function (root) {
  const PAIR = {
    "id": "10004900000",
    "releaseDate": "2025-11-30",
    "name": "鬥子（冠軍）＆鐵斑葉",
    "short": "鬥子（冠軍）",
    "mon": "鐵斑葉",
    "type": "psychic",
    "weak": "bug",
    "role": "strikeP",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "sprint",
    "tags": [
      "超能力",
      "合眾",
      "主角",
      "冠軍",
      "披風"
    ],
    "themeSkills": [
      {
        "tag": "超能力",
        "atk": 30,
        "type": "psychic"
      },
      {
        "tag": "合眾",
        "atk": 8
      },
      {
        "tag": "主角",
        "atk": 8
      },
      {
        "tag": "冠軍",
        "atk": 8
      },
      {
        "tag": "披風",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        115,
        194,
        269,
        566,
        630,
        694,
        886
      ],
      "atk": [
        12,
        64,
        112,
        310,
        350,
        390,
        510
      ],
      "def": [
        8,
        27,
        45,
        111,
        127,
        143,
        191
      ],
      "spa": [
        7,
        31,
        52,
        140,
        160,
        180,
        240
      ],
      "spd": [
        9,
        31,
        52,
        129,
        145,
        161,
        209
      ],
      "spe": [
        9,
        53,
        95,
        260,
        296,
        332,
        440
      ]
    },
    "moves": [
      {
        "id": 416,
        "name": "終極衝擊",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "psychic",
        "cat": "phys",
        "power": 223,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "notes": "資料表是 4 條招式計量槽；被動「在未來磨練的一擊」使出終極衝擊時減少使用１條，已直接套用。"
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
        "id": 6163,
        "name": "光刃之精神劍",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無攻擊必定會命中。讓對手陷入畏縮狀態。即使對象為複數，招式的威力也不會降低。當場地為任一場地時，威力會變成１．５倍。當場地為電氣場地時，會將場地變成電氣場地。當場地為青草場地時，會將場地變成青草場地。當場地為精神場地時，會將場地變成精神場地。",
        "group": "buddy",
        "type": "psychic",
        "cat": "phys",
        "power": 350,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "oppAll",
        "noSpread": true,
        "onUse": [
          {
            "op": "terrain",
            "type": "electric",
            "ex": false,
            "if": {
              "k": "terrain",
              "type": "electric"
            }
          },
          {
            "op": "terrain",
            "type": "grass",
            "ex": false,
            "if": {
              "k": "terrain",
              "type": "grass"
            }
          },
          {
            "op": "terrain",
            "type": "psychic",
            "ex": false,
            "if": {
              "k": "terrain",
              "type": "psychic"
            }
          }
        ],
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 1
          }
        ],
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式",
        "powerIf": [
          {
            "cond": "anyTerrain",
            "mult": 1.5,
            "label": "任一場地"
          }
        ]
      },
      {
        "id": 10046,
        "name": "炎炎鬥志的榮耀",
        "desc": "將場地變成電氣場地。提高自己的攻擊６階段。讓自己變成下次計量槽消耗０狀態。提高自己的下次物理招式威力增強２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "field",
        "onUse": [
          {
            "op": "terrain",
            "type": "electric",
            "ex": false
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 6
          },
          {
            "op": "freeNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 2,
            "cat": "phys",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 118200,
      "name": "邁向互助未來之精神劍",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "psychic",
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
        "id": 28040701,
        "name": "合眾的熱血少女",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有合眾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "合眾",
            "cap": 0.5
          }
        ]
      },
      {
        "id": 25010401,
        "name": "未來的光劍",
        "desc": "當自己使出「驅勁能量」或我方使場地變成電氣場地時，將會發揮下列所有效果。讓發動拍組招式所需的行動數減少１次。提高自己的下次物理招式威力增強２階段。",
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
                "n": 2,
                "cat": "phys",
                "who": "self"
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
                "n": 2,
                "cat": "phys",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 99036501,
        "name": "在未來磨練的一擊",
        "desc": "一般屬性的招式會變成超能力屬性。使出自己的「終極衝擊」時，會減少使用１條招式計量槽。使出招式攻擊成功時，會降低對手的防禦３階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -3
              }
            ]
          }
        ]
      },
      {
        "id": 99036601,
        "name": "堅定不移的鋼鐵正義",
        "desc": "當場地為任一場地時，會提高拍組招式的威力。當場地為任一場地時，對手的攻擊不會擊中要害。",
        "power": [
          {
            "scope": "sync",
            "value": 0.9,
            "cond": "anyTerrain"
          }
        ],
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000490000,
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
        "cell": 1000490001,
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
        "cell": 1000490002,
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
        "cell": 1000490003,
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
        "cell": 1000490004,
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
        "cell": 1000490005,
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
        "cell": 1000490006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "moveId": 6163,
        "kind": "passive",
        "name": "光刃之精神劍：首次招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "firstMoveUse": true,
              "requireHit": true,
              "moveId": 6163,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 6163,
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000490007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "訓練家出招後賦予物理增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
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
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1000490008,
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
        "cell": 1000490009,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1000490010,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1000490011,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 416,
        "value": 2,
        "name": "終極衝擊：威力+2"
      },
      {
        "cell": 1000490012,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 416,
        "value": 2,
        "name": "終極衝擊：威力+2"
      },
      {
        "cell": 1000490013,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 416,
        "value": 2,
        "name": "終極衝擊：威力+2"
      },
      {
        "cell": 1000490014,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "moveId": 416,
        "kind": "passive",
        "name": "終極衝擊：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 416,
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
        "cell": 1000490015,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次拍組招式後場地招式計量槽加速",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1000490016,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "無傷上場時附帶回復",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1000490017,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "場地生效時寶可夢招式及拍組招式↑３",
        "effect": {
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.3,
              "cond": "anyTerrain"
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為任一場地時，會提高自己的招式和拍組招式的威力。"
      },
      {
        "cell": 1000490018,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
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
        "cell": 1000490019,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1000490020,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1000490021,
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
        "cell": 1000490022,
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
        "cell": 1000490023,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6163,
        "value": 2,
        "name": "光刃之精神劍：威力+2"
      },
      {
        "cell": 1000490024,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6163,
        "value": 2,
        "name": "光刃之精神劍：威力+2"
      },
      {
        "cell": 1000490025,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6163,
        "value": 2,
        "name": "光刃之精神劍：威力+2"
      },
      {
        "cell": 1000490026,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 19170,
        "kind": "passive",
        "name": "驅勁能量：招式後下次效果絕佳威力提升９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19170,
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
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1000490027,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -3,
        "z": 6,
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
        "cell": 1000490028,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1000490029,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1000490030,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1000490031,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1000490032,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6163,
        "value": 2,
        "name": "光刃之精神劍：威力+2"
      },
      {
        "cell": 1000490033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6163,
        "value": 2,
        "name": "光刃之精神劍：威力+2"
      },
      {
        "cell": 1000490034,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 6163,
        "kind": "passive",
        "name": "光刃之精神劍：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6163,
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
        "cell": 1000490035,
        "energy": 9,
        "orbs": 108,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "電氣場地時招式計量槽加速２",
        "effect": {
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
        "cell": 1000490036,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1000490037,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "moveId": 10046,
        "kind": "passive",
        "name": "炎炎鬥志的榮耀：首次招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "firstMoveUse": true,
              "moveId": 10046,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10046,
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000490038,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "電氣場地時間延長５",
        "effect": {
          "extends": [
            {
              "field": "terrain",
              "key": "electric",
              "sec": 50
            }
          ]
        },
        "encoded": true,
        "desc": "場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間。"
      },
      {
        "cell": 1000490039,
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
        "cell": 1000490040,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "畏縮無效",
        "effect": {
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1000490041,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 416,
        "value": 2,
        "name": "終極衝擊：威力+2"
      },
      {
        "cell": 1000490042,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 416,
        "value": 2,
        "name": "終極衝擊：威力+2"
      },
      {
        "cell": 1000490043,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 416,
        "value": 10,
        "name": "終極衝擊：命中率+10"
      },
      {
        "cell": 1000490044,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "精神場地時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "psychic"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為精神場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1000490045,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1000490046,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後變成精神場地",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "terrain",
                  "type": "psychic",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將場地變成精神場地。"
      },
      {
        "cell": 1000490047,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "精神場地時間延長５",
        "effect": {
          "extends": [
            {
              "field": "terrain",
              "key": "psychic",
              "sec": 50
            }
          ]
        },
        "encoded": true,
        "desc": "場地變成精神場地的瞬間在場上時，會延長精神場地的持續時間。"
      },
      {
        "cell": 1000490048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 118200,
        "value": 25,
        "name": "邁向互助未來之精神劍：威力+25"
      },
      {
        "cell": 1000490049,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 118200,
        "value": 25,
        "name": "邁向互助未來之精神劍：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16010304,
        "name": "拍組招式效果絕佳時威力↑４",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": "superEffective"
          }
        ],
        "key": "arcLucky16010304"
      },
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
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
